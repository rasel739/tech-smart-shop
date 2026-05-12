interface ProductSpecsProps {
  specifications: Record<string, string>;
}

const ProductSpecs = ({ specifications }: ProductSpecsProps) => {
  const entries = Object.entries(specifications);

  return (
    <div className='bg-white rounded-xl border border-gray-100 overflow-hidden'>
      <h3 className='font-semibold text-gray-800 px-5 py-3 bg-gray-50 border-b border-gray-100'>Specifications</h3>
      <div className='divide-y divide-gray-50'>
        {entries.map(([key, value], i) => (
          <div key={key} className={`flex px-5 py-3 text-sm ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
            <span className='w-40 flex-shrink-0 text-gray-500 font-medium'>{key}</span>
            <span className='text-gray-800'>{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductSpecs;
