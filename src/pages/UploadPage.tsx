import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import api from '@/lib/axios';
import { ArrowLeft, Upload, X, Image as ImageIcon } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

interface UploadedImage {
  id: string;
  url: string;
  file: File;
}

const UploadPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [uploading, setUploading] = useState(false);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    const newImages: UploadedImage[] = files.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      url: URL.createObjectURL(file),
      file,
    }));

    setImages(prev => [...prev, ...newImages]);
  };

  const removeImage = (id: string) => {
    setImages(prev => {
      const image = prev.find(img => img.id === id);
      if (image) {
        URL.revokeObjectURL(image.url);
      }
      return prev.filter(img => img.id !== id);
    });
  };

  const handleUpload = async () => {
    if (images.length === 0) {
      toast({
        title: 'No images selected',
        description: 'Please select at least one image to upload',
        variant: 'destructive',
      });
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      images.forEach(image => {
        formData.append('images', image.file);
      });

      await api.post('/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      toast({
        title: 'Upload successful',
        description: `${images.length} image(s) uploaded successfully`,
      });

      setImages([]);
      navigate('/admin');
    } catch (error: any) {
      toast({
        title: 'Upload failed',
        description: error.response?.data?.message || 'Please try again',
        variant: 'destructive',
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="mx-auto max-w-4xl p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <Button
            onClick={() => navigate('/admin')}
            variant="outline"
            size="sm"
            className="mb-4 border-border hover:bg-secondary"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          
          <h1 className="text-3xl font-bold text-foreground">Upload Images</h1>
          <p className="mt-1 text-muted-foreground">
            Upload price lists and hairstyle examples
          </p>
        </div>

        <div className="rounded-2xl bg-card p-6 shadow-card">
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="image-upload">Select Images</Label>
              <div className="relative">
                <Input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <label
                  htmlFor="image-upload"
                  className="flex cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-border bg-secondary p-12 transition-all hover:border-primary/50 hover:bg-secondary/80"
                >
                  <div className="text-center">
                    <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                    <p className="mt-4 text-sm font-medium text-foreground">
                      Click to select images
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      PNG, JPG, WEBP up to 10MB each
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {images.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Preview ({images.length} image{images.length > 1 ? 's' : ''})</Label>
                  <Button
                    onClick={handleUpload}
                    disabled={uploading}
                    className="bg-gradient-barber text-primary-foreground hover:opacity-90"
                  >
                    <Upload className="mr-2 h-4 w-4" />
                    {uploading ? 'Uploading...' : 'Upload All'}
                  </Button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {images.map(image => (
                    <div
                      key={image.id}
                      className="group relative overflow-hidden rounded-xl border-2 border-border bg-secondary"
                    >
                      <img
                        src={image.url}
                        alt="Preview"
                        className="h-48 w-full object-cover"
                      />
                      <button
                        onClick={() => removeImage(image.id)}
                        className="absolute right-2 top-2 rounded-lg bg-destructive p-1.5 text-destructive-foreground opacity-0 transition-opacity group-hover:opacity-100"
                      >
                        <X className="h-4 w-4" />
                      </button>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/90 to-transparent p-3">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <ImageIcon className="h-3 w-3" />
                          <span className="truncate">{image.file.name}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadPage;
