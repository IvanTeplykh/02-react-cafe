export interface Votes {
  [key: string]: number;
}

export type VoteType = 'good' | 'neutral' | 'bad'; 

export interface VoteStatsProps {
    votes: Votes;
    totalVotes: number;
    positiveRate: number;
}

export interface VoteOptionsProps {
    onVote: (vote: VoteType) => void;
    onReset: () => void;
    canReset: boolean;
}

