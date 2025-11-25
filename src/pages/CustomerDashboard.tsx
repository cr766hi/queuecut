import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import api from '@/lib/axios';
import { LogOut, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface QueueEntry {
  id: number;
  queueNumber: number;
  customerName: string;
  status: 'waiting' | 'in-progress' | 'done';
  createdAt: string;
}

const CustomerDashboard = () => {
  const { logout } = useAuth();
  const { toast } = useToast();
  const [queue, setQueue] = useState<QueueEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [myQueue, setMyQueue] = useState<QueueEntry | null>(null);

  useEffect(() => {
    fetchQueue();
    const interval = setInterval(fetchQueue, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchQueue = async () => {
    try {
      const response = await api.get('/queue');
      setQueue(response.data);
      
      // Find current user's queue entry
      const userQueue = response.data.find((entry: QueueEntry) => entry.status !== 'done');
      setMyQueue(userQueue || null);
    } catch (error) {
      console.error('Failed to fetch queue');
    }
  };

  const takeNumber = async () => {
    setLoading(true);
    try {
      await api.post('/queue/take');
      toast({
        title: 'Queue number taken',
        description: 'You will be notified when it\'s your turn',
      });
      fetchQueue();
    } catch (error: any) {
      toast({
        title: 'Failed to take number',
        description: error.response?.data?.message || 'Please try again',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'waiting':
        return <Clock className="h-4 w-4" />;
      case 'in-progress':
        return <AlertCircle className="h-4 w-4" />;
      case 'done':
        return <CheckCircle2 className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'waiting':
        return 'bg-muted text-muted-foreground';
      case 'in-progress':
        return 'bg-primary text-primary-foreground';
      case 'done':
        return 'bg-secondary text-secondary-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="mx-auto max-w-4xl p-4 sm:p-6 lg:p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Customer Dashboard</h1>
            <p className="mt-1 text-muted-foreground">Welcome to QueueCut</p>
          </div>
          <Button
            onClick={logout}
            variant="outline"
            size="sm"
            className="border-border hover:bg-secondary"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>

        {myQueue ? (
          <div className="mb-8 rounded-2xl bg-gradient-barber p-6 shadow-glow">
            <div className="text-center">
              <p className="text-sm font-medium text-primary-foreground/80">Your Queue Number</p>
              <div className="my-4 text-6xl font-bold text-primary-foreground">
                {myQueue.queueNumber}
              </div>
              <Badge className={`${getStatusColor(myQueue.status)} flex w-fit mx-auto gap-2 px-4 py-2`}>
                {getStatusIcon(myQueue.status)}
                <span className="capitalize">{myQueue.status.replace('-', ' ')}</span>
              </Badge>
            </div>
          </div>
        ) : (
          <div className="mb-8 rounded-2xl bg-card p-8 text-center shadow-card">
            <h2 className="mb-4 text-xl font-semibold text-foreground">
              Ready to get your haircut?
            </h2>
            <Button
              onClick={takeNumber}
              disabled={loading}
              size="lg"
              className="bg-gradient-barber text-primary-foreground hover:opacity-90"
            >
              {loading ? 'Taking number...' : 'Take Queue Number'}
            </Button>
          </div>
        )}

        <div className="rounded-2xl bg-card p-6 shadow-card">
          <h2 className="mb-6 text-xl font-semibold text-foreground">Current Queue</h2>
          
          {queue.length === 0 ? (
            <p className="text-center text-muted-foreground">No one in queue yet</p>
          ) : (
            <div className="space-y-3">
              {queue.filter(entry => entry.status !== 'done').map((entry) => (
                <div
                  key={entry.id}
                  className={`rounded-xl border-2 p-4 transition-all ${
                    myQueue?.id === entry.id
                      ? 'border-primary bg-primary/5 shadow-glow'
                      : 'border-border bg-secondary'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-barber font-bold text-primary-foreground">
                        {entry.queueNumber}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{entry.customerName}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(entry.createdAt).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(entry.status)}>
                      {getStatusIcon(entry.status)}
                      <span className="ml-2 capitalize">{entry.status.replace('-', ' ')}</span>
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;
