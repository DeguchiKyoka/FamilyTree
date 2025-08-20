import { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useFamilyTreeStore } from '../store';

const PersonForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    kana: '',
    gender: 'male',
    birthDate: '',
    occupation: '',
    isDeceased: false,
    photo: null,
    photoUrl: '',
  });

  const { addPerson } = useFamilyTreeStore();

  const onDrop = acceptedFiles => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = e => {
        setFormData(prev => ({
          ...prev,
          photo: file,
          photoUrl: e.target.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif'],
    },
    maxFiles: 1,
  });

  const handleSubmit = e => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert('名前は必須項目です');
      return;
    }
    addPerson(formData);
    setFormData({
      name: '',
      kana: '',
      gender: 'male',
      birthDate: '',
      occupation: '',
      isDeceased: false,
      photo: null,
      photoUrl: '',
    });
  };

  const handleKanaInput = e => {
    // カタカナのみ許可
    const value = e.target.value.replace(/[^ァ-ヶー]/g, '');
    setFormData(prev => ({ ...prev, kana: value }));
  };

  return (
    <div className="bg-white bg-opacity-90 rounded-xl p-6 shadow-lg">
      <h2 className="text-xl font-bold text-gray-800 mb-4">人物追加</h2>
      <div className="border-b border-purple-400 mb-4"></div>

      {/* 画像アップロード */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          画像
        </label>
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-colors ${
            isDragActive
              ? 'border-purple-500 bg-purple-50'
              : 'border-gray-300 hover:border-purple-400'
          }`}
        >
          <input {...getInputProps()} />
          {formData.photoUrl ? (
            <div className="relative">
              <img
                src={formData.photoUrl}
                alt="Preview"
                className="w-full h-20 object-cover rounded"
              />
              <button
                type="button"
                onClick={e => {
                  e.stopPropagation();
                  setFormData(prev => ({ ...prev, photo: null, photoUrl: '' }));
                }}
                className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
              >
                ×
              </button>
            </div>
          ) : (
            <p className="text-gray-600 text-sm">
              {isDragActive
                ? '画像をここにドロップ...'
                : 'クリックして画像を選択'}
            </p>
          )}
        </div>
      </div>

      {/* 名前 */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          名前 <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={e =>
            setFormData(prev => ({ ...prev, name: e.target.value }))
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          placeholder="例: 山田 太郎"
          required
        />
      </div>

      {/* カタカナ */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          カタカナ
        </label>
        <input
          type="text"
          value={formData.kana}
          onChange={handleKanaInput}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          placeholder="例: ヤマダ タロウ"
        />
      </div>

      {/* 性別 */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          性別
        </label>
        <div className="flex space-x-2">
          <button
            type="button"
            onClick={() => setFormData(prev => ({ ...prev, gender: 'male' }))}
            className={`px-4 py-2 rounded-lg transition-colors ${
              formData.gender === 'male'
                ? 'bg-blue-500 text-white'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            男性
          </button>
          <button
            type="button"
            onClick={() => setFormData(prev => ({ ...prev, gender: 'female' }))}
            className={`px-4 py-2 rounded-lg transition-colors ${
              formData.gender === 'female'
                ? 'bg-pink-500 text-white'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            女性
          </button>
        </div>
      </div>

      {/* 生年月日 */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          生年月日
        </label>
        <input
          type="date"
          value={formData.birthDate}
          onChange={e =>
            setFormData(prev => ({ ...prev, birthDate: e.target.value }))
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>

      {/* 職業 */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          職業
        </label>
        <input
          type="text"
          value={formData.occupation}
          onChange={e =>
            setFormData(prev => ({ ...prev, occupation: e.target.value }))
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          placeholder="例: 会社員"
        />
      </div>

      {/* 故人 */}
      <div className="mb-6">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={formData.isDeceased}
            onChange={e =>
              setFormData(prev => ({ ...prev, isDeceased: e.target.checked }))
            }
            className="mr-2"
          />
          <span className="text-sm font-medium text-gray-700">故人</span>
        </label>
      </div>

      {/* 追加ボタン */}
      <button
        type="submit"
        onClick={handleSubmit}
        className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white py-2 px-4 rounded-lg hover:from-purple-600 hover:to-purple-700 transition-colors font-medium"
      >
        人物を追加
      </button>
    </div>
  );
};

export default PersonForm;
