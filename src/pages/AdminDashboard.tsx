import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import api from '@/lib/axios';
import { LogOut, Upload, Trash2, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';

interface QueueEntry {
  id: number;
  queueNumber: number;
  customerName: string;
  status: 'waiting' | 'in-progress' | 'done';
  createdAt: string;
}

const AdminDashboard = () => {
  const { logout } = useAuth();
  const { toast } = useToast();
  const [queue, setQueue] = useState<QueueEntry[]>([]);
  const [loading, setLoading] = useState<number | null>(null);

  useEffect(() => {
    fetchQueue();
    const interval = setInterval(fetchQueue, 3000);
    return () => clearInterval(interval);
  }, []);

  const fetchQueue = async () => {
    try {
      const response = await api.get('/queue');
      setQueue(response.data);
    } catch (error) {
      console.error('Failed to fetch queue');
    }
  };

  const updateStatus = async (id: number, status: 'waiting' | 'in-progress' | 'done') => {
    setLoading(id);
    try {
      await api.patch(`/queue/${id}`, { status });
      toast({
        title: 'Status updated',
        description: `Queue entry marked as ${status}`,
      });
      fetchQueue();
    } catch (error) {
      toast({
        title: 'Failed to update status',
        variant: 'destructive',
      });
    } finally {
      setLoading(null);
    }
  };

  const deleteEntry = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this entry?')) return;
    
    setLoading(id);
    try {
      await api.delete(`/queue/${id}`);
      toast({
        title: 'Entry deleted',
        description: 'Queue entry has been removed',
      });
      fetchQueue();
    } catch (error) {
      toast({
        title: 'Failed to delete entry',
        variant: 'destructive',
      });
    } finally {
      setLoading(null);
    }
  };

  const getNextStatus = (current: string): 'waiting' | 'in-progress' | 'done' | null => {
    switch (current) {
      case 'waiting':
        return 'in-progress';
      case 'in-progress':
        return 'done';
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
      <div className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="mt-1 text-muted-foreground">Manage customer queue</p>
          </div>
          <div className="flex gap-3">
            <Link to="/upload">
              <Button
                variant="outline"
                size="sm"
                className="border-border hover:bg-secondary"
              >
                <Upload className="mr-2 h-4 w-4" />
                Upload Images
              </Button>
            </Link>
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
        </div>

        <div className="rounded-2xl bg-card p-6 shadow-card">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">Queue Entries</h2>
            <Badge variant="outline" className="text-base">
              {queue.filter(e => e.status !== 'done').length} active
            </Badge>
          </div>

          {queue.length === 0 ? (
            <p className="text-center text-muted-foreground">No queue entries yet</p>
          ) : (
            <div className="space-y-4">
              {queue.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-xl border-2 border-border bg-secondary p-4 transition-all hover:border-primary/50"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-barber text-xl font-bold text-primary-foreground">
                        {entry.queueNumber}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{entry.customerName}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(entry.createdAt).toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status.replace('-', ' ')}
                      </Badge>
                      
                      {getNextStatus(entry.status) && (
                        <Button
                          onClick={() => updateStatus(entry.id, getNextStatus(entry.status)!)}
                          disabled={loading === entry.id}
                          size="sm"
                          className="bg-gradient-barber text-primary-foreground hover:opacity-90"
                        >
                          {loading === entry.id ? (
                            'Updating...'
                          ) : (
                            <>
                              Move to {getNextStatus(entry.status)?.replace('-', ' ')}
                              <ChevronRight className="ml-1 h-4 w-4" />
                            </>
                          )}
                        </Button>
                      )}

                      <Button
                        onClick={() => deleteEntry(entry.id)}
                        disabled={loading === entry.id}
                        size="sm"
                        variant="outline"
                        className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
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

export default AdminDashboard;
