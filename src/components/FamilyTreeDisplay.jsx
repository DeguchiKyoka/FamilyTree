import { useRef, useState } from 'react';
import { useFamilyTreeStore } from '../store';

const FamilyTreeDisplay = () => {
  const { people, relationships, selectedPerson, selectPerson } =
    useFamilyTreeStore();
  const svgRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // 右クリックで編集メニューを表示
  const handleContextMenu = (e, person) => {
    e.preventDefault();
    if (person) {
      selectPerson(person);
      // ここで編集メニューを表示するロジックを追加
      const menu = document.createElement('div');
      menu.className =
        'absolute bg-white border border-gray-300 rounded shadow-lg p-2 z-50';
      menu.style.left = e.pageX + 'px';
      menu.style.top = e.pageY + 'px';

      const editButton = document.createElement('button');
      editButton.textContent = '編集';
      editButton.className =
        'block w-full text-left px-3 py-2 hover:bg-gray-100 rounded';
      editButton.onclick = () => {
        selectPerson(person);
        // 編集フォームを表示するロジックはApp.jsxで処理
        menu.remove();
      };

      menu.appendChild(editButton);
      document.body.appendChild(menu);

      // クリックしたらメニューを削除
      setTimeout(() => {
        document.addEventListener('click', function removeMenu() {
          menu.remove();
          document.removeEventListener('click', removeMenu);
        });
      }, 0);
    }
  };

  // 人物の位置を計算
  const calculatePositions = () => {
    const positions = {};
    const centerX = 600;
    const centerY = 400;
    const radius = 200;

    people.forEach((person, index) => {
      const angle = (index / people.length) * 2 * Math.PI;
      positions[person.id] = {
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle),
      };
    });

    return positions;
  };

  const positions = calculatePositions();

  // 関係性の色を取得
  const getRelationshipColor = relationship => {
    switch (relationship) {
      case 'marriage':
        return '#d32f2f';
      case 'divorce':
        return '#757575';
      case 'sibling':
        return '#f57c00';
      case 'parent-child':
        return '#388e3c';
      default:
        return '#666666';
    }
  };

  // 人物の色を取得
  const getPersonColor = gender => {
    return gender === 'male' ? '#2196f3' : '#e91e63';
  };

  // 家系図を画像として保存
  const handleSaveAsImage = () => {
    // SVG要素を取得
    const svgElement = svgRef.current;
    if (!svgElement) return;

    // SVGの内容をXML文字列として取得
    const svgString = new XMLSerializer().serializeToString(svgElement);

    // SVGをBlobに変換
    const blob = new Blob([svgString], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);

    // 画像を表示するための新しいウィンドウを開く
    const newWindow = window.open('', '_blank');
    if (newWindow) {
      newWindow.document.write(`
        <html>
          <head><title>家系図</title></head>
          <body style="margin: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; background: #f8f9fa;">
            <img src="${url}" alt="家系図" style="max-width: 100%; max-height: 100%;"/>
          </body>
        </html>
      `);
    }

    // URLを解放
    URL.revokeObjectURL(url);
  };

  // ズーム機能
  const handleZoom = direction => {
    setScale(prev => {
      const newScale = direction === 'in' ? prev * 1.2 : prev / 1.2;
      return Math.max(0.5, Math.min(3, newScale));
    });
  };

  // ドラッグ開始
  const handleMouseDown = e => {
    if (e.target.closest('svg')) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    }
  };

  // ドラッグ中
  const handleMouseMove = e => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  // ドラッグ終了
  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // ホイールズーム
  const handleWheel = e => {
    e.preventDefault();
    const direction = e.deltaY < 0 ? 'in' : 'out';
    handleZoom(direction);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white text-center py-4 rounded-t-xl">
        <h1 className="text-2xl font-bold">家系図</h1>
        <div className="flex justify-center space-x-2 mt-2">
          <button
            onClick={() => handleZoom('out')}
            className="bg-white bg-opacity-20 hover:bg-opacity-30 px-3 py-1 rounded text-sm"
          >
            -
          </button>
          <span className="text-sm bg-white bg-opacity-20 px-3 py-1 rounded">
            {Math.round(scale * 100)}%
          </span>
          <button
            onClick={() => handleZoom('in')}
            className="bg-white bg-opacity-20 hover:bg-opacity-30 px-3 py-1 rounded text-sm"
          >
            +
          </button>
        </div>
      </div>

      <div
        className="flex-1 bg-white bg-opacity-90 p-4 rounded-b-xl relative overflow-hidden"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      >
        <div
          id="family-tree-svg"
          className="min-w-full min-h-full"
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
            transformOrigin: '0 0',
          }}
        >
          <svg
            ref={svgRef}
            viewBox="0 0 1200 800"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            {/* 背景 */}
            <rect width="1200" height="800" fill="#f8f9fa" />

            {/* 関係性の線 */}
            {relationships.map(rel => {
              const person1 = people.find(p => p.id == rel.person1);
              const person2 = people.find(p => p.id == rel.person2);
              if (!person1 || !person2) return null;

              const pos1 = positions[rel.person1];
              const pos2 = positions[rel.person2];
              if (!pos1 || !pos2) return null;

              return (
                <line
                  key={rel.id}
                  x1={pos1.x}
                  y1={pos1.y}
                  x2={pos2.x}
                  y2={pos2.y}
                  stroke={getRelationshipColor(rel.relationship)}
                  strokeWidth={rel.relationship === 'marriage' ? 3 : 2}
                  strokeDasharray={
                    rel.relationship === 'divorce' ? '5,5' : 'none'
                  }
                />
              );
            })}

            {/* 人物 */}
            {people.map(person => {
              const pos = positions[person.id];
              if (!pos) return null;

              const isSelected = selectedPerson?.id === person.id;
              const color = getPersonColor(person.gender);

              return (
                <g
                  key={person.id}
                  onClick={() => selectPerson(person)}
                  onContextMenu={e => handleContextMenu(e, person)}
                >
                  {/* 円 */}
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={isSelected ? 45 : 40}
                    fill={color}
                    stroke={isSelected ? '#333' : '#666'}
                    strokeWidth={isSelected ? 3 : 2}
                    className="cursor-pointer transition-all"
                  />

                  {/* 画像 */}
                  {person.photoUrl && (
                    <>
                      <defs>
                        <clipPath id={`clip-${person.id}`}>
                          <circle cx={pos.x} cy={pos.y} r={35} />
                        </clipPath>
                      </defs>
                      <image
                        href={person.photoUrl}
                        x={pos.x - 35}
                        y={pos.y - 35}
                        width={70}
                        height={70}
                        clipPath={`url(#clip-${person.id})`}
                        preserveAspectRatio="xMidYMid slice"
                      />
                    </>
                  )}

                  {/* 名前 */}
                  <text
                    x={pos.x}
                    y={pos.y + 60}
                    textAnchor="middle"
                    fill="#333"
                    fontSize="14"
                    fontWeight="bold"
                    className="cursor-pointer"
                  >
                    {person.name}
                  </text>

                  {/* 選択中のハイライト */}
                  {isSelected && (
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={50}
                      fill="none"
                      stroke="#ffd700"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                    />
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* 凡例 */}
        <div className="absolute bottom-4 left-4 bg-white bg-opacity-90 p-3 rounded-lg shadow">
          <h3 className="font-bold text-sm mb-2">凡例:</h3>
          <div className="space-y-1 text-xs">
            <div className="flex items-center">
              <div className="w-4 h-0.5 bg-red-600 mr-2"></div>
              <span>結婚</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-0.5 bg-gray-600 mr-2"></div>
              <span>離婚</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-0.5 bg-orange-500 mr-2"></div>
              <span>兄弟姉妹</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-0.5 bg-green-600 mr-2"></div>
              <span>親子</span>
            </div>
            <div className="flex items-center mt-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
              <span>男性</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-pink-500 rounded-full mr-2"></div>
              <span>女性</span>
            </div>
          </div>
        </div>

        {/* 説明 */}
        <div className="absolute bottom-4 right-4 text-sm text-gray-600">
          人物をクリックすると詳細情報が表示されます
        </div>
      </div>

      {/* 保存ボタン */}
      <button
        onClick={handleSaveAsImage}
        className="bg-green-600 text-white py-2 px-6 rounded-lg hover:bg-green-700 transition-colors font-medium mt-4 mx-auto"
      >
        家系図を画像で保存
      </button>
    </div>
  );
};

export default FamilyTreeDisplay;
