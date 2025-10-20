'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { EmployeeWithRelations } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  Users,
  ArrowLeft,
  Briefcase,
  Building2
} from 'lucide-react';
import { format } from 'date-fns';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';

export default function EmployeeDetail() {
  const params = useParams();
  const router = useRouter();
  const [employee, setEmployee] = useState<EmployeeWithRelations | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const response = await fetch(`/api/employees/${params.id}`);
        if (response.ok) {
          const data = await response.json();
          setEmployee(data);
        } else {
          router.push('/');
        }
      } catch (error) {
        console.error('Error fetching employee:', error);
        router.push('/');
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchEmployee();
    }
  }, [params.id, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-10 w-32 mb-6" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Skeleton className="h-64 w-full" />
            </div>
            <div>
              <Skeleton className="h-48 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!employee) {
    return null;
  }

  const initials = `${employee.firstName[0]}${employee.lastName[0]}`;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => router.push('/')}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Directory
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Info */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-start gap-6">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={employee.avatar || undefined} alt={`${employee.firstName} ${employee.lastName}`} />
                    <AvatarFallback className="text-2xl">{initials}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h1 className="text-3xl font-bold mb-2">
                      {employee.firstName} {employee.lastName}
                    </h1>
                    <div className="flex items-center gap-2 mb-3">
                      <Briefcase className="h-4 w-4 text-muted-foreground" />
                      <span className="text-lg text-muted-foreground">
                        {employee.jobTitle}
                      </span>
                    </div>
                    <Badge variant="secondary" className="text-sm">
                      {employee.department}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    Contact Information
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <a
                        href={`mailto:${employee.email}`}
                        className="text-sm hover:underline"
                      >
                        {employee.email}
                      </a>
                    </div>
                    {employee.phone && (
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <a
                          href={`tel:${employee.phone}`}
                          className="text-sm hover:underline"
                        >
                          {employee.phone}
                        </a>
                      </div>
                    )}
                    {employee.location && (
                      <div className="flex items-center gap-3">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{employee.location}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-3">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">
                        Started {format(new Date(employee.startDate), 'MMMM d, yyyy')}
                      </span>
                    </div>
                  </div>
                </div>

                {employee.bio && (
                  <>
                    <Separator />
                    <div>
                      <h3 className="font-semibold mb-3">About</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {employee.bio}
                      </p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Manager */}
            {employee.manager && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    Reports To
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Link href={`/employees/${employee.manager.id}`}>
                    <div className="flex items-center gap-3 hover:bg-accent p-2 rounded-lg transition-colors cursor-pointer">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={employee.manager.avatar || undefined} />
                        <AvatarFallback>
                          {employee.manager.firstName[0]}{employee.manager.lastName[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-sm truncate">
                          {employee.manager.firstName} {employee.manager.lastName}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {employee.manager.jobTitle}
                        </p>
                      </div>
                    </div>
                  </Link>
                </CardContent>
              </Card>
            )}

            {/* Direct Reports */}
            {employee.directReports && employee.directReports.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    Direct Reports ({employee.directReports.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {employee.directReports.map((report) => (
                    <Link key={report.id} href={`/employees/${report.id}`}>
                      <div className="flex items-center gap-3 hover:bg-accent p-2 rounded-lg transition-colors cursor-pointer">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={report.avatar || undefined} />
                          <AvatarFallback className="text-xs">
                            {report.firstName[0]}{report.lastName[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-sm truncate">
                            {report.firstName} {report.lastName}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {report.jobTitle}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
