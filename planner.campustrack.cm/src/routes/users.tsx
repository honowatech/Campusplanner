import { createFileRoute } from '@tanstack/react-router';
import { UserManager } from '@/src/components/UserManager';
import {
  useUsers,
  useCreateUser,
  useUpdateUser,
  useDeleteUser,
  usePendingUsers,
  useApproveUser,
  useRejectUser,
  useDeactivateUser,
} from '@/src/hooks/useUsers';
import { useDepartments } from '@/src/hooks/useDepartments';
import { User } from '@/src/lib/types';
import type { CreateUserData } from '@/src/services/userService';
import { useState } from 'react';
import { LoadingSpinner } from '@/src/components/LoadingSpinner';
import { ErrorState } from '@/src/components/ErrorState';
import { useDebouncedValue } from '@/src/hooks/useDebouncedValue';
import { useAuth } from '@/src/auth';
import { useTranslation } from '@/src/utils/i18n';
import { Building2 } from 'lucide-react';

export const Route = createFileRoute('/users')({
  component: UsersPage,
});

/**
 * Code de l'école à communiquer au personnel et aux étudiants : il rattache
 * leur demande d'inscription (/register) à cette école.
 */
function SchoolCodeBanner() {
  const { user } = useAuth();
  const { t } = useTranslation();
  const tenant = user?.tenant;

  if (!tenant || tenant.is_demo) return null;

  return (
    <div className="mb-4 flex items-start gap-3 rounded-lg border border-indigo-100 bg-indigo-50 px-4 py-3 text-sm">
      <Building2 size={18} className="mt-0.5 shrink-0 text-indigo-600" aria-hidden="true" />
      <div>
        <p className="text-gray-700">
          {t('schoolCodeLabel')}{' '}
          <code className="rounded bg-white px-1.5 py-0.5 font-mono font-semibold text-indigo-700">
            {tenant.slug}
          </code>
        </p>
        <p className="mt-0.5 text-gray-500">{t('schoolCodeShare')}</p>
      </div>
    </div>
  );
}

function UsersPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebouncedValue(search);
  const {
    data: appUsers,
    isLoading: usersLoading,
    isError: usersError,
    refetch: refetchUsers,
  } = useUsers({
    page,
    search: debouncedSearch || undefined,
  });
  const { data: departments, isLoading: departmentsLoading } = useDepartments();

  const createUser = useCreateUser();
  const updateUser = useUpdateUser();
  const deleteUser = useDeleteUser();
  const { data: pendingData } = usePendingUsers();
  const approveUser = useApproveUser();
  const rejectUser = useRejectUser();
  const deactivateUser = useDeactivateUser();

  const handleAdd = (user: CreateUserData) => {
    createUser.mutate(user);
  };

  const handleUpdate = (user: User) => {
    updateUser.mutate({
      id: user.id,
      data: {
        name: user.name,
        email: user.email,
        department_id: user.department_id,
      },
    });
  };

  const handleDelete = (id: number) => {
    deleteUser.mutate(id);
  };

  const handleApprove = (id: number, role?: string) => {
    approveUser.mutate({ id, role });
  };

  const handleRejectAccount = (id: number) => {
    rejectUser.mutate(id);
  };

  const handleDeactivate = (id: number) => {
    deactivateUser.mutate(id);
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  if (usersLoading || departmentsLoading) {
    return <LoadingSpinner />;
  }

  if (usersError) {
    return <ErrorState onRetry={() => refetchUsers()} />;
  }

  return (
    <>
      <SchoolCodeBanner />
      <UserManager
        users={appUsers?.data ?? []}
        departments={departments?.data ?? []}
        currentPage={appUsers?.current_page || 1}
        totalPages={appUsers?.last_page || 1}
        onPageChange={setPage}
        searchTerm={search}
        onSearchChange={handleSearchChange}
        onAdd={handleAdd}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
        pendingUsers={pendingData?.data ?? []}
        onApprove={handleApprove}
        onReject={handleRejectAccount}
        onDeactivate={handleDeactivate}
      />
    </>
  );
}
