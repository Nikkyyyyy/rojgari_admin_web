import type { ServiceCategory } from '../types/category'

// NOTE: No longer used — CategoriesPage now loads real data from the backend.
// Kept only so the file stays type-valid; safe to delete once the API wiring
// is verified.
export const categoriesMockData: ServiceCategory[] = [
  { id: 'cat-001', name: 'Plumbing', description: 'Plumbing, pipe fitting, tap repair, etc.', iconName: 'plumbing', displayOrder: 1, workerCount: 24 },
  { id: 'cat-002', name: 'Electrical', description: 'Electrical wiring, repair, installation, etc.', iconName: 'electrical', displayOrder: 2, workerCount: 22 },
  { id: 'cat-003', name: 'Carpentry', description: 'Wood work, furniture repair, etc.', iconName: 'carpentry', displayOrder: 3, workerCount: 18 },
  { id: 'cat-004', name: 'AC Repair', description: 'AC installation, repair and servicing.', iconName: 'ac_repair', displayOrder: 4, workerCount: 16 },
  { id: 'cat-005', name: 'Painting', description: 'Wall painting, house painting, etc.', iconName: 'painting', displayOrder: 5, workerCount: 15 },
  { id: 'cat-006', name: 'Mechanic', description: 'Vehicle repair and maintenance.', iconName: 'mechanic', displayOrder: 6, workerCount: 20 },
  { id: 'cat-007', name: 'Gardening', description: 'Garden cleaning, landscaping and plant care.', iconName: 'gardening', displayOrder: 7, workerCount: 12 },
  { id: 'cat-008', name: 'Appliance Repair', description: 'Repair of household and kitchen appliances.', iconName: 'appliance_repair', displayOrder: 8, workerCount: 14 },
  { id: 'cat-009', name: 'Maid / Cleaning', description: 'Home cleaning, maid service, etc.', iconName: 'cleaning', displayOrder: 9, workerCount: 30 },
  { id: 'cat-010', name: 'Computer / TV Repair', description: 'Computer, laptop and TV repair.', iconName: 'computer_repair', displayOrder: 10, workerCount: 11 },
  { id: 'cat-011', name: 'Pest Control', description: 'Residential and commercial pest control.', iconName: 'pest_control', displayOrder: 11, workerCount: 9 },
  { id: 'cat-012', name: 'Home Shifting', description: 'Packing, moving and home relocation services.', iconName: 'home_shifting', displayOrder: 12, workerCount: 13 },
]
