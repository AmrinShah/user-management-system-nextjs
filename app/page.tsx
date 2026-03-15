"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { UserTable, UserRow } from "@/components/UserTable";
import { Pagination } from "@/components/Pagination";
import toast from "react-hot-toast";

type ApiResponse = {
  data: UserRow[];
  total: number;
  page: number;
  pageSize: number;
};

const PAGE_SIZE = 10;

export default function DashboardPage() {
  const router = useRouter();
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [deleteConfirm, setDeleteConfirm] = useState<{ id: number; name: string } | null>(null);

  const fetchUsers = async (opts?: { page?: number; q?: string }) => {
    const targetPage = opts?.page ?? page;
    const q = opts?.q ?? search;
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set("page", String(targetPage));
      params.set("pageSize", String(PAGE_SIZE));
      if (q.trim()) params.set("q", q.trim());

      const res = await fetch(`/api/users?${params.toString()}`);
      const data: ApiResponse = await res.json();

      if (!res.ok) {
        toast.error("Failed to load users");
        return;
      }

      setUsers(data.data);
      setTotal(data.total);
      setPage(data.page);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchUsers({ page: 1, q: search });
  };

  const handlePageChange = (newPage: number) => {
    fetchUsers({ page: newPage });
  };

  const handleDeleteClick = (id: number, name: string) => {
    setDeleteConfirm({ id, name });
  };

  const handleDeleteConfirm = async () => {
    if (!deleteConfirm) return;
    const { id } = deleteConfirm;
    setDeleteConfirm(null);

    try {
      const res = await fetch(`/api/users/${id}`, {
        method: "DELETE"
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data?.error ?? "Failed to delete user");
        return;
      }

      toast.success("User deleted successfully");
      const pageAfterDelete =
        users.length === 1 && page > 1 ? page - 1 : page;
      await fetchUsers({ page: pageAfterDelete });
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete user");
    }
  };

  return (
    <div className="space-y-6">
      {/* Page header with Add User button on the right */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500">Manage users and view overview</p>
        </div>
        <button
          type="button"
          onClick={() => router.push("/add-user")}
          className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors shrink-0"
        >
          <span className="mr-1.5">+</span> Add User
        </button>
      </div>

      {/* Stats card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Total Users</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{loading ? "—" : total}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Current Page</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{page}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-2 lg:col-span-1">
          <p className="text-sm font-medium text-slate-500">Results per page</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{PAGE_SIZE}</p>
        </div>
      </div>

      {/* Users table card */}
      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="px-4 sm:px-6 py-4 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">Users</h2>
          <p className="mt-0.5 text-sm text-slate-500">Search and manage user accounts</p>
          <form
            onSubmit={handleSearchSubmit}
            className="mt-4 flex w-full max-w-md gap-2"
          >
            <input
              type="text"
              placeholder="Search by name or email..."
              className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              Search
            </button>
          </form>
        </div>

        <UserTable
          users={users}
          loading={loading}
          onDeleteClick={handleDeleteClick}
        />

        <div className="px-4 sm:px-6 py-4 border-t border-slate-200 bg-slate-50/50">
          <Pagination
            page={page}
            pageSize={PAGE_SIZE}
            total={total}
            onPageChange={handlePageChange}
          />
        </div>
      </div>

      {/* Delete confirmation modal */}
      {deleteConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50"
          onClick={() => setDeleteConfirm(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
        >
          <div
            className="bg-white rounded-xl shadow-xl max-w-sm w-full p-6 border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="delete-modal-title" className="text-lg font-semibold text-slate-800 mb-2">
              Delete user?
            </h3>
            <p className="text-slate-600 text-sm mb-6">
              Are you sure you want to delete <strong>{deleteConfirm.name}</strong>? This cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                type="button"
                onClick={() => setDeleteConfirm(null)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteConfirm}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
