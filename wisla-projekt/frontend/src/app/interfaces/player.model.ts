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

export interface PlayerProfile {
  readonly updatedAt: string;
  readonly id: string;
  readonly url: string;
  readonly name: string;
  readonly description: string;
  readonly nameInHomeCountry: string;
  readonly imageUrl: string;
  readonly placeOfBirth: {
    readonly city: string;
    readonly country: string;
  };
  readonly height: number;
  readonly citizenship: string[];
  readonly isRetired: boolean;
  readonly position: {
    readonly main: string;
    readonly other: string[];
  };
  readonly foot: string;
  readonly shirtNumber: string;
  readonly club: {
    readonly id: string;
    readonly name: string;
    readonly joined: string;
    readonly contractExpires: string;
    readonly contractOption: string;
  };
  readonly marketValue: number;
  readonly agent: {
    readonly name: string;
    readonly url: string;
  };
  readonly socialMedia: unknown[];
  readonly trainerProfile: Record<string, unknown>;
  readonly relatives: unknown[];
}

export interface AdditionalPlayerData {
  readonly url: string;
  readonly placeOfBirth: {
    readonly city: string;
    readonly country: string;
  };
}

export interface PlayerRequest {
  readonly updatedAt: string;
  readonly id: string;
  readonly players: Player[];
}
