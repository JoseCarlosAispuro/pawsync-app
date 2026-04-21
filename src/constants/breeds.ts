import type { Species } from '@/types'

export const BREEDS: Record<Species, string[]> = {
  Dog: [
    'Australian Shepherd','Basset Hound','Beagle','Belgian Malinois','Bernese Mountain Dog',
    'Bichon Frisé','Border Collie','Boston Terrier','Boxer','Bulldog',
    'Bullmastiff','Cane Corso','Cavalier King Charles Spaniel','Chihuahua','Chow Chow',
    'Cocker Spaniel','Dachshund','Dalmatian','Doberman Pinscher','French Bulldog',
    'German Shepherd','German Shorthaired Pointer','Golden Retriever','Great Dane','Greyhound',
    'Irish Setter','Jack Russell Terrier','Labrador Retriever','Lhasa Apso','Maltese',
    'Miniature Pinscher','Miniature Schnauzer','Newfoundland','Old English Sheepdog','Papillon',
    'Pekingese','Pit Bull Terrier','Pointer','Pomeranian','Poodle',
    'Portuguese Water Dog','Pug','Rhodesian Ridgeback','Rottweiler','Saint Bernard',
    'Samoyed','Scottish Terrier','Shar Pei','Shetland Sheepdog','Shih Tzu',
    'Siberian Husky','Staffordshire Bull Terrier','Vizsla','Weimaraner','Whippet',
    'Yorkshire Terrier','Mixed','Other',
  ],
  Cat: [
    'Abyssinian','American Shorthair','Bengal','Birman','British Shorthair',
    'Burmese','Devon Rex','Exotic Shorthair','Maine Coon','Manx',
    'Norwegian Forest Cat','Persian','Ragdoll','Russian Blue','Scottish Fold',
    'Siamese','Siberian','Sphynx','Turkish Angora','Mixed','Other',
  ],
  Bird: [
    'African Grey Parrot','Amazon Parrot','Budgerigar','Canary','Cockatiel',
    'Cockatoo','Conure','Finch','Lovebird','Macaw','Other',
  ],
  Rabbit: [
    'Dutch','English Angora','Flemish Giant','Holland Lop','Lionhead',
    'Mini Rex','Netherland Dwarf','Other',
  ],
  Other: ['Mixed','Other'],
}

export const SPECIES_EMOJI: Record<Species, string> = {
  Dog:    '🐕',
  Cat:    '🐈',
  Bird:   '🐦',
  Rabbit: '🐇',
  Other:  '🐾',
}

export const ALL_SPECIES: Species[] = ['Dog', 'Cat', 'Bird', 'Rabbit', 'Other']
