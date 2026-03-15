import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { UserForm } from "@/components/UserForm";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditUserPage({ params }: PageProps) {
  const { id } = await params;
  const idNum = Number(id);
  if (Number.isNaN(idNum)) {
    notFound();
  }

  const user = await prisma.user.findUnique({
    where: { id: idNum }
  });

  if (!user) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/"
          className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-700 mb-2"
        >
          <span className="mr-1">←</span> Dashboard
        </Link>
        <h1 className="text-2xl font-bold text-slate-900">Edit User</h1>
        <p className="mt-1 text-sm text-slate-500">Update user account details</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden max-w-xl">
        <div className="px-4 sm:px-6 py-4 border-b border-slate-200 bg-slate-50/50">
          <h2 className="text-lg font-semibold text-slate-900">User details</h2>
          <p className="text-sm text-slate-500">Edit the form below to update this user</p>
        </div>
        <div className="p-4 sm:p-6">
          <UserForm
            mode="edit"
            initialValues={{
              id: user.id,
              name: user.name,
              email: user.email,
              role: (user.role?.toUpperCase() === "ADMIN"
                ? "ADMIN"
                : "USER") as "ADMIN" | "USER"
            }}
          />
        </div>
      </div>
    </div>
  );
}
