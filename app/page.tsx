import { ContractCard } from "@/components/contract-card";
import { SectionHeading } from "@/components/section-heading";
import {
  collectibleEggTypes,
  getHeroContracts,
  getSeasonalSpotlights,
  getUpcomingCollectibles
} from "@/lib/contracts";

export default function HomePage() {
  const { nextNonPe, nextPe, nextUltraPe } = getHeroContracts();
  const collectibles = getUpcomingCollectibles();
  const seasonalSpotlights = getSeasonalSpotlights();

  return (
    <main className="page-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">Egg contract predictor</p>
          <h1>Upcoming Contracts</h1>
          <p className="hero-copy">
            This first version mirrors the spreadsheet front page. For now, players only see the next predicted contracts and key seasonal highlights.
          </p>
        </div>
        <div className="credit-box">
          <p>Created by Magma and Sudomeapizza</p>
          <span>Website scaffold ready for future game-server API integrations.</span>
        </div>
      </section>

      <section className="hero-grid">
        <ContractCard title="Next Non-PE Contract" contract={nextNonPe} />
        <ContractCard title="Next PE Contract" contract={nextPe} />
        <ContractCard title="Next Ultra PE Contract" contract={nextUltraPe} highlight />
      </section>

      <section className="content-section">
        <SectionHeading
          title="Next Collectible Contracts"
          description="Pulled from the same source table as the spreadsheet and grouped by collectible egg type."
        />
        <div className="mini-grid">
          {collectibleEggTypes.map((eggType) => {
            const contract = collectibles.get(eggType);
            if (!contract) return null;

            return (
              <ContractCard
                key={eggType}
                title={eggType.replace(/([A-Z])/g, " $1").trim()}
                contract={contract}
                compact
              />
            );
          })}
        </div>
      </section>

      <section className="content-section">
        <SectionHeading
          title="Seasonal PE Contracts"
          description="A lightweight replacement for the lower spreadsheet panel."
        />
        <div className="mini-grid">
          {seasonalSpotlights.map(({ seasonLabel, contract }) => (
            <ContractCard
              key={seasonLabel}
              title={seasonLabel}
              contract={contract}
              compact
            />
          ))}
        </div>
      </section>
    </main>
  );
}
