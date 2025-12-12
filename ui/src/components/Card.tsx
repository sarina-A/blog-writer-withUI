import Link from 'next/link';

interface CardProps {
  title: string;
  subtitle?: string;
  description?: string;
  href?: string;
  actions?: React.ReactNode;
  children?: React.ReactNode;
}

export default function Card({ title, subtitle, description, href, actions, children }: CardProps) {
  const content = (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">{title}</h3>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
          {description && <p className="text-sm text-gray-600 mt-2">{description}</p>}
          {children}
        </div>
        {actions && <div className="flex gap-2 ml-4">{actions}</div>}
      </div>
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}

interface StatCardProps {
  title: string;
  value: number | string;
  icon: string;
  href?: string;
}

export function StatCard({ title, value, icon, href }: StatCardProps) {
  const content = (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center gap-4">
        <div className="text-3xl">{icon}</div>
        <div>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          <p className="text-sm text-gray-500">{title}</p>
        </div>
      </div>
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}
