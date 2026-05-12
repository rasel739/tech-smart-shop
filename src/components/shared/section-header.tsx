import Link from 'next/link';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
}

const SectionHeader = ({ title, subtitle, viewAllHref, viewAllLabel = 'View All' }: SectionHeaderProps) => {
  return (
    <div className='flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-8'>
      <div>
        <h2 className='text-2xl md:text-3xl font-bold text-gray-900 tracking-tight'>{title}</h2>
        {subtitle && <p className='text-gray-500 mt-1 text-sm md:text-base'>{subtitle}</p>}
      </div>
      {viewAllHref && (
        <Link
          href={viewAllHref}
          className='text-sm font-semibold text-[#1ABA1A] hover:text-green-700 transition-colors flex items-center gap-1 group'
        >
          {viewAllLabel}
          <span className='group-hover:translate-x-1 transition-transform'>→</span>
        </Link>
      )}
    </div>
  );
};

export default SectionHeader;
