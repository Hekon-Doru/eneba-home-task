type ResultsMetaProps = {
  total: number;
};

export function ResultsMeta({ total }: ResultsMetaProps) {
  return (
    <div className="text-sm text-white/80 mt-6 mb-4">
      Results found: {total}
    </div>
  );
}
