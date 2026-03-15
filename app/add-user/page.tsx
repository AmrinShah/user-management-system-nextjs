import React from "react";
import Link from "next/link";
import { UserForm } from "@/components/UserForm";

export default function AddUserPage() {
  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/"
          className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-700 mb-2"
        >
          <span className="mr-1">←</span> Dashboard
        </Link>
        <h1 className="text-2xl font-bold text-slate-900">Add User</h1>
        <p className="mt-1 text-sm text-slate-500">Create a new user account</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden max-w-xl">
        <div className="px-4 sm:px-6 py-4 border-b border-slate-200 bg-slate-50/50">
          <h2 className="text-lg font-semibold text-slate-900">User details</h2>
          <p className="text-sm text-slate-500">Fill in the form below to add a new user</p>
        </div>
        <div className="p-4 sm:p-6">
          <UserForm mode="create" />
        </div>
      </div>
    </div>
  );
}
