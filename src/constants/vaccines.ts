import type { Species } from '@/types'

export const VACCINE_NAMES: Record<Species, string[]> = {
  Dog: [
    'Bordetella','Canine Coronavirus','Canine Influenza H3N2','Canine Influenza H3N8',
    'DA2PP','DHPP','DHLPP','Giardia','Leptospirosis','Lyme (Borrelia burgdorferi)',
    'Rabies (1-year)','Rabies (3-year)','Other',
  ],
  Cat: [
    'Bordetella','Chlamydophila felis','FeLV (Feline Leukemia)','FIP (Feline Infectious Peritonitis)',
    'FIV','FVRCP','Rabies (1-year)','Rabies (3-year)','Other',
  ],
  Bird: [
    "Pacheco's Disease (Herpesvirus)",'Polyomavirus',
    'Proventricular Dilatation Disease','Psittacosis (Chlamydiosis)','Other',
  ],
  Rabbit: [
    'Encephalitozoonosis','Myxomatosis','RHDV1','RHDV2 (Rabbit Hemorrhagic Disease)','Other',
  ],
  Other: ['Rabies','Other'],
}

export const DISEASE_TAGS: Record<Species, string[]> = {
  Dog: [
    'Rabies','Distemper','Adenovirus / Hepatitis','Parvovirus','Parainfluenza',
    'Bordetella','Leptospirosis','Lyme Disease','Canine Influenza','Coronavirus','Giardia',
  ],
  Cat: [
    'Rabies','Panleukopenia','Calicivirus','Rhinotracheitis',
    'Feline Leukemia (FeLV)','FIV','Chlamydophila','Bordetella','FIP',
  ],
  Bird:   ["Polyomavirus","Pacheco's Disease","Psittacosis","PDD"],
  Rabbit: ['RHDV1','RHDV2','Myxomatosis','Encephalitozoonosis'],
  Other:  ['Rabies','Other'],
}
