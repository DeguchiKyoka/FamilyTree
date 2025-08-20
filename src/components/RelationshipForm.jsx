import { useState } from 'react';
import { useFamilyTreeStore } from '../store';

const RelationshipForm = () => {
  const [formData, setFormData] = useState({
    person1: '',
    relationship: 'marriage',
    person2: '',
  });

  const { people, addRelationship } = useFamilyTreeStore();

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
    addRelationship(formData);
    setFormData({
      person1: '',
      relationship: 'marriage',
      person2: '',
    });
  };

  const relationshipOptions = [
    { value: 'marriage', label: '結婚' },
    { value: 'divorce', label: '離婚' },
    { value: 'sibling', label: '兄弟姉妹' },
    { value: 'parent-child', label: '子供' },
  ];

  return (
    <div className="bg-white bg-opacity-90 rounded-xl p-6 shadow-lg">
      <h2 className="text-xl font-bold text-gray-800 mb-4">関係性追加</h2>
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

        {/* 追加ボタン */}
        <button
          type="submit"
          className="w-full bg-gray-600 text-white py-2 px-4 rounded-lg hover:bg-gray-700 transition-colors font-medium"
        >
          関係性を追加
        </button>
      </form>
    </div>
  );
};

export default RelationshipForm;
