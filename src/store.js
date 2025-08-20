import { create } from 'zustand';

export const useFamilyTreeStore = create(set => ({
  people: [],
  relationships: [],
  selectedPerson: null,
  selectedRelationship: null,
  addPerson: person =>
    set(state => ({
      people: [...state.people, { ...person, id: Date.now() }],
    })),
  updatePerson: (id, updatedData) =>
    set(state => ({
      people: state.people.map(person =>
        person.id === id ? { ...person, ...updatedData } : person
      ),
    })),
  addRelationship: relationship =>
    set(state => ({
      relationships: [
        ...state.relationships,
        { ...relationship, id: Date.now() },
      ],
    })),
  updateRelationship: (id, updatedData) =>
    set(state => ({
      relationships: state.relationships.map(rel =>
        rel.id === id ? { ...rel, ...updatedData } : rel
      ),
    })),
  selectPerson: person => set({ selectedPerson: person }),
  clearSelectedPerson: () => set({ selectedPerson: null }),
  selectRelationship: relationship =>
    set({ selectedRelationship: relationship }),
  clearSelectedRelationship: () => set({ selectedRelationship: null }),
  saveAsImage: async elementId => {
    const html2canvas = (await import('html2canvas')).default;
    const element = document.getElementById(elementId);
    if (element) {
      const canvas = await html2canvas(element);
      const link = document.createElement('a');
      link.download = 'family-tree.png';
      link.href = canvas.toDataURL();
      link.click();
    }
  },
}));
