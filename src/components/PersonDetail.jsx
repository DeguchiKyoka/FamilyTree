import { useFamilyTreeStore } from '../store';

const PersonDetail = () => {
  const { selectedPerson, clearSelectedPerson } = useFamilyTreeStore();

  if (!selectedPerson) {
    return null;
  }

  const genderColor =
    selectedPerson.gender === 'male' ? 'text-blue-600' : 'text-pink-600';
  const genderText = selectedPerson.gender === 'male' ? '男性' : '女性';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">人物詳細</h2>
            <button
              onClick={clearSelectedPerson}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>
          <div className="border-b border-purple-400 mb-4" />

          <div className="space-y-4">
            {/* 画像 */}
            {selectedPerson.photoUrl && (
              <div className="flex justify-center">
                <img
                  src={selectedPerson.photoUrl}
                  alt={selectedPerson.name}
                  className="w-32 h-32 rounded-full object-cover border-4 border-purple-200"
                />
              </div>
            )}

            {/* 名前 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                名前
              </label>
              <p className="text-lg font-semibold text-gray-900">
                {selectedPerson.name}
              </p>
            </div>

            {/* カタカナ */}
            {selectedPerson.kana && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  カタカナ
                </label>
                <p className="text-gray-700">{selectedPerson.kana}</p>
              </div>
            )}

            {/* 性別 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                性別
              </label>
              <p className={`font-medium ${genderColor}`}>{genderText}</p>
            </div>

            {/* 生年月日 */}
            {selectedPerson.birthDate && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  生年月日
                </label>
                <p className="text-gray-700">{selectedPerson.birthDate}</p>
              </div>
            )}

            {/* 職業 */}
            {selectedPerson.occupation && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  職業
                </label>
                <p className="text-gray-700">{selectedPerson.occupation}</p>
              </div>
            )}

            {/* 故人 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                故人
              </label>
              <p
                className={
                  selectedPerson.isDeceased
                    ? 'text-red-600 font-medium'
                    : 'text-green-600 font-medium'
                }
              >
                {selectedPerson.isDeceased ? 'はい' : 'いいえ'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonDetail;
