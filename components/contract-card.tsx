import { formatDisplayDate, type ContractRecord } from "@/lib/contracts";

type ContractCardProps = {
  title: string;
  contract: ContractRecord;
  compact?: boolean;
  highlight?: boolean;
};

export function ContractCard({
  title,
  contract,
  compact = false,
  highlight = false
}: ContractCardProps) {
  return (
    <article className={`contract-card${compact ? " compact" : ""}${highlight ? " highlight" : ""}`}>
      <div className="card-label">{title}</div>
      <div>
        <h3 className="card-title">{contract.contractName}</h3>
        <p className="card-description">{contract.description}</p>
      </div>
      <dl className="contract-meta">
        <div>
          <dt>Predicted Date</dt>
          <dd>{formatDisplayDate(contract.predictedDate)}</dd>
        </div>
        <div>
          <dt>Last Seen</dt>
          <dd>{formatDisplayDate(contract.lastSeenDate)}</dd>
        </div>
        <div>
          <dt>Egg Type</dt>
          <dd>{contract.eggType}</dd>
        </div>
        <div>
          <dt>Co-op Size</dt>
          <dd>{contract.contractSize}</dd>
        </div>
      </dl>
    </article>
  );
}
