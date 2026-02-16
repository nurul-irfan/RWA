import { BarChart3, Vote, FileText, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';

const proposals = [
  {
    id: 1,
    title: 'Increase Platform Staking Rewards',
    description: 'Proposal to increase staking rewards from 8% to 10% APY for EP token holders.',
    status: 'Active',
    votesFor: 1250000,
    votesAgainst: 450000,
    endDate: '2026-01-25',
  },
  {
    id: 2,
    title: 'New Property Listing Criteria',
    description: 'Update the minimum requirements for property listings on the platform.',
    status: 'Pending',
    votesFor: 0,
    votesAgainst: 0,
    endDate: '2026-02-01',
  },
  {
    id: 3,
    title: 'Community Treasury Allocation',
    description: 'Allocate 5% of treasury funds for marketing and community growth.',
    status: 'Ended',
    votesFor: 2100000,
    votesAgainst: 300000,
    endDate: '2026-01-10',
  },
];

const UserGovernance = () => {
  const handleVote = () => {
    toast({
      title: "Coming Soon",
      description: "Governance voting will be available soon.",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card p-6 lg:p-8 text-center">
        <div className="flex justify-center mb-4">
          <div className="p-4 rounded-full bg-primary/20">
            <BarChart3 className="w-8 h-8 text-primary" />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">Governance</h1>
        <p className="text-muted-foreground mb-4">
          Participate in platform governance and vote on important proposals
        </p>
        <span className="inline-block px-4 py-2 rounded-full bg-primary/20 text-primary text-sm font-medium">
          Coming Soon
        </span>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-4 text-center">
          <Vote className="w-6 h-6 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold text-white">0</p>
          <p className="text-sm text-muted-foreground">Your Voting Power</p>
        </div>
        <div className="glass-card p-4 text-center">
          <FileText className="w-6 h-6 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold text-white">{proposals.length}</p>
          <p className="text-sm text-muted-foreground">Total Proposals</p>
        </div>
        <div className="glass-card p-4 text-center">
          <Users className="w-6 h-6 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold text-white">6,200+</p>
          <p className="text-sm text-muted-foreground">Total Voters</p>
        </div>
      </div>

      {/* Proposals Preview */}
      <div className="glass-card p-6">
        <h2 className="text-xl font-bold text-white mb-6">Upcoming Proposals</h2>
        
        <div className="space-y-4">
          {proposals.map((proposal) => (
            <div 
              key={proposal.id}
              className="p-4 rounded-lg bg-background/30 border border-white/10"
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-medium text-white">{proposal.title}</h3>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  proposal.status === 'Active' 
                    ? 'bg-accent/20 text-accent' 
                    : proposal.status === 'Pending'
                    ? 'bg-yellow-500/20 text-yellow-500'
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {proposal.status}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{proposal.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  Ends: {proposal.endDate}
                </span>
                <Button 
                  size="sm" 
                  variant="outline" 
                  onClick={handleVote}
                  disabled={proposal.status !== 'Active'}
                >
                  Vote
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserGovernance;
