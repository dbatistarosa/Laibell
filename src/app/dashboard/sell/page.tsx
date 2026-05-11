'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Input, Label, Textarea, Select } from '@/components/ui/input';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Loader2, Plus } from 'lucide-react';

export default function SellPage() {
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: 0,
    licenseType: 'personal' as const,
    generationId: '',
  });
  const queryClient = useQueryClient();

  const { data: generations, isLoading: generationsLoading } = useQuery({
    queryKey: ['generations', 'list'],
    queryFn: async () => {
      const response = await axios.get('/api/generations/list');
      return response.data;
    },
  });

  const { data: listings, isLoading: listingsLoading } = useQuery({
    queryKey: ['marketplace', 'my-listings'],
    queryFn: async () => {
      const response = await axios.get('/api/marketplace/listings');
      // Filter to user's listings
      return response.data;
    },
  });

  const createListingMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const response = await axios.post('/api/marketplace/listings', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['marketplace', 'my-listings'] });
      setFormData({
        title: '',
        description: '',
        price: 0,
        licenseType: 'personal',
        generationId: '',
      });
      setIsCreating(false);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.generationId || formData.price <= 0) {
      alert('Please fill in all required fields');
      return;
    }
    await createListingMutation.mutateAsync(formData);
  };

  if (generationsLoading || listingsLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Sell Your Creations</h1>
          <p className="mt-2 text-slate-600">Earn 70% on every sale, Laibell takes 30%</p>
        </div>
        {!isCreating && (
          <Button onClick={() => setIsCreating(true)} className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            New Listing
          </Button>
        )}
      </div>

      {isCreating && (
        <Card className="mb-8">
          <CardHeader>
            <h2 className="text-xl font-bold text-slate-900">Create Listing</h2>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="generation">Select Image</Label>
                <Select
                  id="generation"
                  value={formData.generationId}
                  onChange={(e) =>
                    setFormData({ ...formData, generationId: e.target.value })
                  }
                  className="mt-2 w-full"
                >
                  <option value="">Choose an image...</option>
                  {generations?.map((gen: any) => (
                    <option key={gen.id} value={gen.id}>
                      {gen.prompt.substring(0, 50)}...
                    </option>
                  ))}
                </Select>
              </div>

              <div>
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Creative title for your creation"
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Tell buyers about your creation"
                  className="mt-2 min-h-24"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="price">Price (Credits)</Label>
                  <Input
                    id="price"
                    type="number"
                    min="1"
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: parseInt(e.target.value) })
                    }
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="license">License Type</Label>
                  <Select
                    id="license"
                    value={formData.licenseType}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        licenseType: e.target.value as any,
                      })
                    }
                    className="mt-2"
                  >
                    <option value="personal">Personal Use</option>
                    <option value="commercial">Commercial Use</option>
                    <option value="exclusive">Exclusive</option>
                  </Select>
                </div>
              </div>

              <div className="flex gap-2">
                <Button type="submit" disabled={createListingMutation.isPending}>
                  Publish Listing
                </Button>
                <Button variant="secondary" onClick={() => setIsCreating(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* My Listings */}
      {listings && listings.length > 0 && (
        <div>
          <h2 className="mb-4 text-xl font-bold text-slate-900">Your Listings</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {listings.map((listing: any) => (
              <Card key={listing.id}>
                {listing.generation?.imageUrl && (
                  <img
                    src={listing.generation.imageUrl}
                    alt={listing.title}
                    className="h-40 w-full object-cover"
                  />
                )}
                <CardContent className="pt-4">
                  <h3 className="font-semibold text-slate-900">{listing.title}</h3>
                  <div className="mt-2 space-y-1 text-sm text-slate-600">
                    <p>Price: {listing.price} credits</p>
                    <p>Sales: {listing.salesCount}</p>
                    <p className="capitalize">License: {listing.licenseType}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
