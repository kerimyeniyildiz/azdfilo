export interface Vehicle {
  id: number;
  name: string;
  class: string;
  transmission: string;
  fuel: string;
  seats: number;
  year: string;
  price: number;
  image: string;
}

export const initialVehicles: Vehicle[] = [
  {
    id: 1,
    name: 'Ford Tourneo Courier',
    class: 'Ticari / Aile',
    transmission: 'Otomatik',
    fuel: 'Dizel',
    seats: 5,
    year: '2025',
    price: 1350,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    name: 'Audi A5',
    class: 'Premium',
    transmission: 'Otomatik',
    fuel: 'Benzin',
    seats: 5,
    year: '2025',
    price: 4500,
    image: 'https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    name: 'Dacia Sandero',
    class: 'Ekonomi Sınıfı',
    transmission: 'Otomatik',
    fuel: 'Benzin',
    seats: 5,
    year: '2025',
    price: 1100,
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    name: 'Peugeot 408',
    class: 'SUV / Crossover',
    transmission: 'Otomatik',
    fuel: 'Benzin',
    seats: 5,
    year: '2025',
    price: 2400,
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    name: 'Peugeot 3008',
    class: 'SUV',
    transmission: 'Otomatik',
    fuel: 'Hibrit',
    seats: 5,
    year: '2025',
    price: 2600,
    image: 'https://images.unsplash.com/photo-1550186536-1e948c2aeb3b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    name: 'Fiat Fiorino',
    class: 'Ticari',
    transmission: 'Manuel',
    fuel: 'Dizel',
    seats: 5,
    year: '2025',
    price: 950,
    image: 'https://images.unsplash.com/photo-1583267746897-2cf415eb0715?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 7,
    name: 'Hyundai i20',
    class: 'Ekonomi Sınıfı',
    transmission: 'Otomatik',
    fuel: 'Benzin',
    seats: 5,
    year: '2025',
    price: 1150,
    image: 'https://images.unsplash.com/photo-1629897048514-3dd741ed1d6b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 8,
    name: 'Hyundai Bayon',
    class: 'SUV / Crossover',
    transmission: 'Otomatik',
    fuel: 'Benzin',
    seats: 5,
    year: '2025',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 9,
    name: 'Renault Clio',
    class: 'Ekonomi Sınıfı',
    transmission: 'Otomatik',
    fuel: 'Benzin',
    seats: 5,
    year: '2025',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 10,
    name: 'Renault Megane',
    class: 'Orta Sınıf',
    transmission: 'Otomatik',
    fuel: 'Dizel',
    seats: 5,
    year: '2025',
    price: 1600,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 11,
    name: 'Dacia Sandero Stepway',
    class: 'SUV / Crossover',
    transmission: 'Otomatik',
    fuel: 'Benzin',
    seats: 5,
    year: '2025',
    price: 1400,
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 12,
    name: 'Ford Puma',
    class: 'SUV / Crossover',
    transmission: 'Otomatik',
    fuel: 'Hibrit',
    seats: 5,
    year: '2025',
    price: 2100,
    image: 'https://images.unsplash.com/photo-1519245659620-e859806a8d3b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 13,
    name: 'Citroen C4x',
    class: 'Orta Sınıf',
    transmission: 'Otomatik',
    fuel: 'Benzin',
    seats: 5,
    year: '2025',
    price: 1950,
    image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 14,
    name: 'Fiat Egea',
    class: 'Ekonomi Sınıfı',
    transmission: 'Manuel',
    fuel: 'Dizel',
    seats: 5,
    year: '2025',
    price: 1050,
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 15,
    name: 'Opel Mokka',
    class: 'SUV / Crossover',
    transmission: 'Otomatik',
    fuel: 'Benzin',
    seats: 5,
    year: '2025',
    price: 2200,
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 16,
    name: 'Volkswagen Passat',
    class: 'Üst Orta Sınıf',
    transmission: 'Otomatik',
    fuel: 'Benzin',
    seats: 5,
    year: '2025',
    price: 3200,
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 17,
    name: 'Mercedes C180',
    class: 'Premium',
    transmission: 'Otomatik',
    fuel: 'Benzin',
    seats: 5,
    year: '2025',
    price: 4600,
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80',
  }
];

export const vehicles: Vehicle[] = (() => {
  try {
    const saved = localStorage.getItem('app_vehicles');
    if (saved) return JSON.parse(saved) as Vehicle[];
  } catch (e) {}
  return initialVehicles;
})();

export const saveVehicles = (newVehicles: Vehicle[]) => {
  localStorage.setItem('app_vehicles', JSON.stringify(newVehicles));
  window.location.reload();
};
