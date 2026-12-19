import { ArrowRight, Eye, Heart, MapPin, MessageCircle, Sparkles, Store, Target } from "lucide-react";
import { Link } from "react-router-dom";
import type { ContentSection } from "../../Types/Types";
import { VISIT_ONLY_MODE } from "../../Utils/storefrontMode";

const valueIcons = [Eye, Heart, MessageCircle];

export function StoryExperience({
  storeName,
  sections,
}: {
  storeName: string;
  sections: ContentSection[];
}) {
  return (
    <div className="story-page-design">
      <section className="story-origin-grid" aria-labelledby="story-why-title">
        <div className="story-origin-copy">
          <span className="story-section-kicker">WHY WE’RE HERE</span>
          <h2 id="story-why-title">Good shopping should feel clear, personal, and easy.</h2>
          <p>
            Finding something you love should not feel like guesswork. {storeName} brings
            the boutique collection online so you can take a closer look at product
            photos, descriptions, prices, and listed availability before you visit.
          </p>
          <p>
            Then, when a piece catches your eye, you can get in touch with the shop,
            check the details, and make your choice in a way that feels right for you.
          </p>
        </div>
        <div className="story-purpose-stack">
          <article className="story-purpose-card story-mission-card">
            <span className="story-purpose-icon"><Target size={19} /></span>
            <span className="story-section-kicker">OUR MISSION</span>
            <h3>Make discovery feel effortless.</h3>
            <p>Bring useful product information together, so it is easier to find pieces you would like to explore in person.</p>
          </article>
          <article className="story-purpose-card story-vision-card">
            <span className="story-purpose-icon"><Store size={19} /></span>
            <span className="story-section-kicker">OUR VISION</span>
            <h3>A boutique experience with a human touch.</h3>
            <p>Connect the ease of browsing online with the personal experience of choosing at the shop.</p>
          </article>
        </div>
      </section>

      <section className="story-values-section" aria-labelledby="story-values-title">
        <div className="story-values-heading">
          <div>
            <span className="story-section-kicker">WHAT GUIDES US</span>
            <h2 id="story-values-title">The little things that matter.</h2>
          </div>
          <p>Thoughtful details make it easier to browse with confidence and plan a visit that feels worthwhile.</p>
        </div>
        <div className="story-values-grid">
          {sections.map((section, index) => {
            const Icon = valueIcons[index % valueIcons.length];
            return (
              <article className="story-value-card" key={`${section.heading}-${index}`}>
                <span className="story-value-icon"><Icon size={19} /></span>
                <span className="story-value-number">0{index + 1}</span>
                <h3>{section.heading}</h3>
                <p>{section.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="story-visit-banner" aria-label="Explore the boutique">
        <span className="story-visit-mark"><Sparkles size={20} /></span>
        <div className="story-visit-copy">
          <span className="story-section-kicker">YOUR NEXT STEP</span>
          <h2>{VISIT_ONLY_MODE ? "See what speaks to you." : "Find your next favourite."}</h2>
          <p>
            {VISIT_ONLY_MODE
              ? "Browse the collection, then visit the boutique to see and purchase pieces in person."
              : "Explore the collection and get in touch whenever you need a hand."}
          </p>
        </div>
        <div className="story-visit-actions">
          <Link className="story-visit-primary" to="/shop">Explore the collection <ArrowRight size={16} /></Link>
          <Link className="story-visit-secondary" to={VISIT_ONLY_MODE ? "/contact" : "/shop"}>
            {VISIT_ONLY_MODE ? <MapPin size={15} /> : <Eye size={15} />}
            {VISIT_ONLY_MODE ? "Plan your visit" : "Browse the shop"}
          </Link>
        </div>
      </section>
    </div>
  );
}
