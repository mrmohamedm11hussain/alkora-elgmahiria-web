export type Tier='domestic'|'continental'|'european'
export interface League{id:string;slug:string;nameAr:string;nameEn:string;region:string;tier:Tier}
export interface Club{id:string;slug:string;leagueId:string;nameAr:string;nameEn:string;color:string;logoUrl?:string;foundedYear:number;stadium:string;coach:string;captainName:string;trophiesCount:number;isEgyptianClub:boolean}
export type Pos='GK'|'DEF'|'MID'|'FWD'
export interface Player{id:string;slug:string;nameAr:string;nameEn:string;clubId:string;position:Pos;shirtNumber:number;isEgyptian:boolean;stats:{appearances:number;goals:number;assists:number;minutes:number;rating:number}}
export interface MatchEvent{minute:number;type:'goal'|'assist'|'yellow_card'|'red_card'|'sub';playerName:string;clubId:string}
export interface Match{id:string;leagueId:string;round:string;kickoffIso:string;status:'upcoming'|'live'|'finished';minute?:number;homeClubId:string;awayClubId:string;homeScore:number|null;awayScore:number|null;venue:string;events:MatchEvent[]}
export type CM=Record<string,Club>
