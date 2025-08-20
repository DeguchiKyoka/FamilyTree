import { useState } from 'react';
import PersonForm from './components/PersonForm';
import RelationshipForm from './components/RelationshipForm';
import FamilyTreeDisplay from './components/FamilyTreeDisplay';
import PersonDetail from './components/PersonDetail';
import PersonEditForm from './components/PersonEditForm';
import RelationshipEditForm from './components/RelationshipEditForm';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('person');

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            家系図管理アプリ
          </h1>
          <p className="text-gray-600">家族の繋がりを可視化する</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* 左側サイドバー */}
          <div className="lg:col-span-1 space-y-6">
            {/* タブ切り替え */}
            <div className="bg-white bg-opacity-90 rounded-xl p-2 shadow-lg">
              <div className="flex space-x-1">
                <button
                  onClick={() => setActiveTab('person')}
                  className={`flex-1 py-2 px-4 rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'person'
                      ? 'bg-purple-500 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  人物追加
                </button>
                <button
                  onClick={() => setActiveTab('relationship')}
                  className={`flex-1 py-2 px-4 rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'relationship'
                      ? 'bg-purple-500 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  関係性追加
                </button>
              </div>
            </div>

            {/* フォーム表示 */}
            <div className="space-y-6">
              {activeTab === 'person' && <PersonForm />}
              {activeTab === 'relationship' && <RelationshipForm />}
            </div>
          </div>

          {/* 右側家系図表示エリア */}
          <div className="lg:col-span-3">
            <FamilyTreeDisplay />
          </div>
        </div>

        {/* 人物詳細 - 画面中央に固定表示 */}
        <PersonDetail />

        {/* 人物編集フォーム - 画面中央に固定表示 */}
        <PersonEditForm />

        {/* 関係性編集フォーム - 画面中央に固定表示 */}
        <RelationshipEditForm />
      </div>
    </div>
  );
}

export default App;
