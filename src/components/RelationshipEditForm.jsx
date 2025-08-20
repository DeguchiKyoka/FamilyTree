import { useState, useEffect } from 'react';
import { useFamilyTreeStore } from '../store';

const RelationshipEditForm = () => {
  const {
    people,
    selectedRelationship,
    updateRelationship,
    clearSelectedRelationship,
  } = useFamilyTreeStore();

  const [formData, setFormData] = useState({
    person1: '',
    relationship: 'marriage',
    person2: '',
  });

  // 選択された関係性のデータをフォームに設定
  useEffect(() => {
    if (selectedRelationship) {
      setFormData({
        person1: selectedRelationship.person1 || '',
        relationship: selectedRelationship.relationship || 'marriage',
        person2: selectedRelationship.person2 || '',
      });
    }
  }, [selectedRelationship]);

  const handleSubmit = e => {
    e.preventDefault();
    if (!formData.person1 || !formData.person2) {
      alert('人物1と人物2を選択してください');
      return;
    }
    if (formData.person1 === formData.person2) {
      alert('同一人物は選択できません');
      return;
    }
    updateRelationship(selectedRelationship.id, formData);
    clearSelectedRelationship();
  };

  const relationshipOptions = [
    { value: 'marriage', label: '結婚' },
    { value: 'divorce', label: '離婚' },
    { value: 'sibling', label: '兄弟姉妹' },
    { value: 'parent-child', label: '子供' },
  ];

  const handleCancel = () => {
    clearSelectedRelationship();
  };

  if (!selectedRelationship) {
    return null;
  }

  return (
    <div className="bg-white bg-opacity-90 rounded-xl p-6 shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">関係性編集</h2>
        <button
          onClick={handleCancel}
          className="text-gray-500 hover:text-gray-700 text-2xl"
        >
          ×
        </button>
      </div>
      <div className="border-b border-purple-400 mb-4"></div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* 人物1 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            人物1
          </label>
          <select
            value={formData.person1}
            onChange={e =>
              setFormData(prev => ({ ...prev, person1: e.target.value }))
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="">選択してください</option>
            {people.map(person => (
              <option key={person.id} value={person.id}>
                {person.name}
              </option>
            ))}
          </select>
        </div>

        {/* 関係性 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            関係性
          </label>
          <select
            value={formData.relationship}
            onChange={e =>
              setFormData(prev => ({ ...prev, relationship: e.target.value }))
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            {relationshipOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* 人物2 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            人物2
          </label>
          <select
            value={formData.person2}
            onChange={e =>
              setFormData(prev => ({ ...prev, person2: e.target.value }))
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="">選択してください</option>
            {people.map(person => (
              <option key={person.id} value={person.id}>
                {person.name}
              </option>
            ))}
          </select>
        </div>

        {/* ボタン */}
        <div className="flex space-x-3">
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-purple-500 to-purple-600 text-white py-2 px-4 rounded-lg hover:from-purple-600 hover:to-purple-700 transition-colors font-medium"
          >
            更新
          </button>
          <button
            type="button"
            onClick={handleCancel}
            className="flex-1 bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors font-medium"
          >
            キャンセル
          </button>
        </div>
      </form>
    </div>
  );
};

export default RelationshipEditForm;
