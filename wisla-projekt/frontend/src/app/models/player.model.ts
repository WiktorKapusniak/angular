export interface Player {
  readonly id: string;
  readonly name: string;
  readonly position: string;
  readonly dateOfBirth: string;
  readonly age: number;
  readonly nationality: string[];
  readonly height: number;
  readonly foot: string;
  readonly joinedOn: string;
  readonly signedFrom: string;
  readonly contract: string;
  readonly marketValue?: number;
  readonly status?: string;
  readonly photoUrl?: string;
}
export interface PlayerRequest {
  updatedAt: string;
  id: string;
  players: Player[];
}
