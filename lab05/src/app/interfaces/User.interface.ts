import { UserAddress } from './UserAddress.interface';
export interface User {
  id: string;
  imie: string;
  nazwisko: string;
  numerTelefonu: string;
  rokUrodzenia: number;
  address: UserAddress;
}
