// import React, { useState } from 'react';
import   { useState } from 'react';
import { ChevronLeft, ChevronRight, Home } from 'lucide-react';

const Presentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    // Slide 1: Title
    {
      title: "B Cells and Plasma Cells in Transplant Rejection",
      subtitle: "Understanding the Immunological Mechanisms of Antibody-Mediated Rejection",
      type: "title"
    },

    // Slide 2: Introduction
    {
      title: "Antibody-Mediated Rejection: A Major Clinical Challenge",
      content: [
        "AMR accounts for ~50% of late kidney allograft losses",
        "Caused primarily by donor-specific antibodies (DSAs)",
        "Chronic active AMR (cAMR) is particularly difficult to treat",
        "Current treatments show limited efficacy"
      ],
      note: "AMR remains one of the most significant barriers to long-term transplant success."
    },

    // Slide 3: B Cell Development
    {
      title: "B Cell Development Overview",
      subtitle: "From Bone Marrow to Peripheral Lymphoid Organs",
      content: [
        "Pro-B cell → Pre-B cell → Immature B cell → Mature Naive B cell",
        "Key Surface Markers:",
        "• CD19+, CD20+ (most B cell stages)",
        "• CD38+ (variable expression)",
        "• BCR (B cell receptor) expression essential"
      ],
      note: "Surface markers are crucial therapeutic targets."
    },

    // Slide 4: B Cell Activation
    {
      title: "Two Pathways of B Cell Activation",
      columns: [
        {
          title: "T Cell-Independent (TI)",
          items: [
            "Rapid, short-lived",
            "Primarily IgM antibodies",
            "Low affinity",
            "No germinal center"
          ]
        },
        {
          title: "T Cell-Dependent (TD)",
          items: [
            "Requires T-B cell interactions",
            "High-affinity antibodies",
            "Germinal center formation",
            "Memory B cells + LLPCs"
          ]
        }
      ]
    },

    // Slide 5: Germinal Center
    {
      title: "The Germinal Center Reaction",
      subtitle: "Where High-Affinity Antibodies Are Born",
      columns: [
        {
          title: "Dark Zone",
          items: [
            "Rapid B cell proliferation",
            "Somatic hypermutation",
            "BCR diversity generation"
          ]
        },
        {
          title: "Light Zone",
          items: [
            "Antigen presentation by FDCs",
            "TFH cell interaction",
            "Positive selection"
          ]
        }
      ],
      outcome: "Outcomes: Memory B cells + Long-lived plasma cells"
    },

    // Slide 6: IL-6
    {
      title: "Critical Role of IL-6 in Humoral Immunity",
      subtitle: "IL-6: The Master Regulator",
      content: [
        "Functions in B Cell Biology:",
        "1. Drives TFH cell differentiation",
        "2. Promotes B cell → plasmablast → plasma cell differentiation",
        "3. Essential for plasma cell survival",
        "4. Promotes antibody class switching (IgM → IgG)",
        "5. Inhibits Treg cell development",
        "",
        "Clinical Implication: Blocking IL-6 or IL-6R disrupts multiple steps"
      ]
    },

    // Slide 7: T-B Interactions
    {
      title: "T Cell-B Cell Interactions",
      subtitle: "The Dance of Costimulation",
      content: [
        "Key Molecular Interactions:",
        "• CD40-CD154: Essential for B cell activation",
        "• CD28-CD80/86: T cell costimulation",
        "• ICOS-ICOSL: Promotes TFH cell formation",
        "• PD-1-PDL1: Regulates GC B cell selection",
        "",
        "Therapeutic Targets:",
        "• Belatacept (CTLA4-Ig): Blocks CD28-CD80/86",
        "• Anti-CD40/CD154 antibodies: Prevent T-B collaboration"
      ]
    },

    // Slide 8: Memory B Cells
    {
      title: "Memory B Cells - The Silent Reservoir",
      subtitle: "Long-Term Immunological Memory",
      content: [
        "Characteristics:",
        "• IgD-, CD27+/-, CD38hi, CD138-",
        "• Can persist for 50+ years in humans",
        "• Rapidly reactivate upon antigen re-exposure",
        "",
        "Clinical Significance:",
        "• IgG+ memory B cells: Rapidly differentiate to plasma cells",
        "• IgM+ memory B cells: More likely to re-enter germinal centers",
        "",
        "Challenge: PRA-negative patients may harbor memory B cells"
      ]
    },

    // Slide 9: Plasmablasts vs Plasma Cells
    {
      title: "Plasmablasts vs. Plasma Cells",
      subtitle: "Understanding the Antibody-Secreting Cell Continuum",
      table: [
        ["Feature", "Plasmablasts", "Short-lived PCs", "Long-lived PCs"],
        ["Lifespan", "Days", "Days-weeks", "Decades"],
        ["Location", "Blood, spleen", "Spleen, lymph nodes", "Bone marrow"],
        ["CD19", "+", "+/-", "-"],
        ["CD20", "+/-", "-", "-"],
        ["CD38", "++", "+++", "+++"],
        ["CD138", "+/-", "+", "++"],
        ["Proliferation", "+++", "+", "-"]
      ]
    },

    // Slide 10: LLPCs
    {
      title: "Long-Lived Plasma Cells (LLPCs)",
      subtitle: "The Root Cause of Persistent DSAs",
      content: [
        "Key Features:",
        "• Reside in bone marrow survival niches",
        "• CD19-, CD20-, CD38hi, CD138+, BCMA+",
        "• Constitutive antibody secretion (no antigen needed)",
        "• Survive for decades without dividing",
        "• Resistant to conventional immunosuppressants",
        "",
        "Survival Factors:",
        "• IL-6, BAFF, APRIL",
        "• Bone marrow stromal cells",
        "• CXCL12-CXCR4 axis"
      ]
    },

    // Slide 11: LLPC Resistance
    {
      title: "Why LLPCs Are So Difficult to Target",
      subtitle: "The Challenge of Plasma Cell Resistance",
      content: [
        "Resistance Mechanisms:",
        "",
        "1. Lack of CD20 expression → Rituximab ineffective",
        "2. Non-dividing cells → Cyclophosphamide ineffective",
        "3. Protected bone marrow niche → Physical sanctuary",
        "4. High anti-apoptotic protein expression (MCL-1, BCL-2)",
        "5. Enhanced proteostasis (XBP1, FKBP13, autophagy)",
        "",
        "Result: Standard immunosuppression fails to eliminate DSA source"
      ]
    },

    // Slide 12: DSA Mechanisms
    {
      title: "DSA Effector Mechanisms",
      subtitle: "How Antibodies Damage the Transplant",
      columns: [
        {
          title: "Complement-Dependent Cytotoxicity (CDC)",
          items: [
            "Classical pathway activation",
            "MAC insertion → endothelial injury",
            "C3a, C5a → inflammation",
            "C4d deposition (diagnostic)"
          ]
        },
        {
          title: "Antibody-Dependent Cellular Cytotoxicity (ADCC)",
          items: [
            "FcγRIIIA (CD16) on NK cells",
            "Fc region binds NK cells",
            "Perforin, granzymes release",
            "Endothelial destruction"
          ]
        }
      ]
    },

    // Slide 13: Current Treatments
    {
      title: "Current Treatment Limitations",
      subtitle: "Why Standard Therapies Fail",
      content: [
        "Plasmapheresis/PLEX:",
        "✓ Removes circulating antibodies | ✗ Temporary effect (rebound)",
        "",
        "Intravenous Immunoglobulin (IVIg):",
        "✓ Multiple mechanisms | ✗ Variable efficacy, expensive",
        "",
        "Rituximab (Anti-CD20):",
        "✓ Depletes CD20+ B cells | ✗ Ineffective against plasma cells"
      ]
    },

    // Slide 14: Anti-CD38
    {
      title: "Emerging Therapy #1 - Anti-CD38 Antibodies",
      subtitle: "Targeting Plasma Cells Directly",
      content: [
        "Daratumumab / Isatuximab:",
        "• Target CD38hi plasma cells",
        "• Multiple killing mechanisms: Direct apoptosis, CDC, ADCC",
        "• Inhibition of CD38 enzymatic activity",
        "",
        "Clinical Experience:",
        "• Depletes bone marrow plasma cells",
        "• Variable effect on DSA levels (30-70% responders)",
        "• Caution: Also depletes CD38+ NK cells and Tregs",
        "",
        "Ongoing Trials: Testing in cAMR and for desensitization"
      ]
    },

    // Slide 15: Proteasome Inhibitors
    {
      title: "Emerging Therapy #2 - Proteasome Inhibitors",
      subtitle: "Exploiting Plasma Cell Achilles' Heel",
      content: [
        "Mechanism:",
        "• Plasma cells produce massive amounts of immunoglobulin",
        "• Require proteasome to clear misfolded proteins",
        "• Proteasome inhibition → ER stress → apoptosis",
        "",
        "Bortezomib / Carfilzomib:",
        "• Originally for multiple myeloma",
        "• Tested in AMR with mixed results",
        "",
        "Challenges: Toxicity, compensatory B cell expansion, DSA rebound",
        "Better Strategy: Combination with belatacept"
      ]
    },

    // Slide 16: IL-6 Inhibition
    {
      title: "Emerging Therapy #3 - IL-6 Pathway Inhibition",
      subtitle: "Disrupting Multiple Steps",
      content: [
        "Tocilizumab (Anti-IL-6R) / Clazakizumab (Anti-IL-6):",
        "",
        "Mechanisms of Action:",
        "1. ↓ TFH cell differentiation",
        "2. ↓ B cell → plasma cell transition",
        "3. ↓ Plasma cell survival",
        "4. ↑ Treg cell development",
        "5. ↓ Endothelial activation and fibrosis",
        "",
        "Clinical Results:",
        "• Stabilizes eGFR in cAMR patients",
        "• Reduces DSA levels (variable)",
        "• Improved graft survival vs. historical controls"
      ]
    },

    // Slide 17: BCMA Therapies
    {
      title: "Novel Approaches - BCMA-Targeted Therapies",
      subtitle: "Precision Strike on Plasma Cells",
      content: [
        "B Cell Maturation Antigen (BCMA):",
        "• Highly expressed on plasma cells",
        "• Essential for plasma cell survival",
        "",
        "Therapeutic Strategies:",
        "",
        "1. Anti-BCMA × CD3 Bispecific Antibodies",
        "   • Redirect T cells to kill BCMA+ plasma cells",
        "   • Example: REGN5458 (in trials)",
        "",
        "2. CAR-T-BCMA",
        "   • Genetically modified T cells targeting BCMA",
        "   • Potential for long-lasting plasma cell depletion"
      ]
    },

    // Slide 18: Complement Inhibition
    {
      title: "Targeting Antibody Function - Complement Inhibition",
      subtitle: "Preventing Antibody Effector Mechanisms",
      content: [
        "Eculizumab (Anti-C5):",
        "• Blocks terminal complement (C5 → C5a + MAC)",
        "• ✓ Effective in C1q+ DSA-mediated rejection",
        "• ✗ Doesn't prevent ADCC",
        "• Expensive, requires frequent dosing",
        "",
        "C1 Esterase Inhibitor (C1-INH):",
        "• Blocks classical and lectin pathways",
        "• ✓ May prevent antibody affinity maturation",
        "• ✓ Reduces C1q+ DSA levels",
        "",
        "Emerging: Anti-C1s antibodies, factor B inhibitors"
      ]
    },

    // Slide 19: Antibody Depletion
    {
      title: "Novel Antibody Depletion Strategies",
      subtitle: "Directly Targeting Pathogenic Antibodies",
      content: [
        "Imlifidase (IdeS):",
        "• IgG-degrading enzyme from Streptococcus",
        "• ✓ Rapid DSA elimination (<24 hours)",
        "• ✗ Can only be used once (immunogenic)",
        "",
        "FcRn Inhibitors (Efgartigimod):",
        "• Block antibody recycling via FcRn receptor",
        "• ↓ IgG half-life from 21 days to ~2 days",
        "• ✓ Reversible, repeatable dosing",
        "• FDA approved for myasthenia gravis",
        "• Under investigation for transplantation"
      ]
    },

    // Slide 20: Combination Therapy
    {
      title: "Combination Therapy - The Future Approach",
      subtitle: "No Single Agent Can Do It All",
      content: [
        "Rational Combination Strategy:",
        "",
        "Phase 1: Rapid Antibody Reduction",
        "→ Imlifidase or FcRn inhibitor",
        "",
        "Phase 2: Eliminate Antibody Sources",
        "→ Anti-CD38 (plasma cells) + Anti-CD20 (B cells)",
        "",
        "Phase 3: Prevent Regeneration",
        "→ Costimulation blockade (belatacept) + IL-6 inhibition",
        "",
        "Phase 4: Maintenance",
        "→ Continue targeting germinal center formation"
      ]
    },

    // Slide 21: Clinical Framework
    {
      title: "Clinical Decision-Making Framework",
      subtitle: "Personalizing AMR Treatment",
      content: [
        "Consider:",
        "1. Timing: Acute vs. chronic AMR",
        "2. DSA characteristics: C1q-binding, MFI, class I vs. II",
        "3. Histology: Degree of chronicity (cg, ct, ci scores)",
        "4. Previous treatments: What has been tried?",
        "5. NK cell involvement: ADCC vs. CDC predominant?",
        "",
        "Emerging Biomarkers:",
        "• Memory B cell enumeration",
        "• Plasma cell burden (bone marrow biopsy)",
        "• Molecular signatures (gene expression)",
        "• C1q-binding capacity of DSA"
      ]
    },

    // Slide 22: Key Takeaways
    {
      title: "Key Takeaways",
      content: [
        "1. Long-lived plasma cells are the root cause of persistent DSAs—they must be eliminated or controlled",
        "",
        "2. Memory B cells represent a reservoir that can rapidly regenerate antibody responses",
        "",
        "3. IL-6 plays a central role in multiple steps of antibody production",
        "",
        "4. Combination therapy is essential—no single agent addresses all mechanisms",
        "",
        "5. Timing matters—treatment during subclinical AMR is more effective",
        "",
        "6. Multiple novel therapies are in development, offering hope"
      ]
    },

    // Slide 23: Conclusion
    {
      title: "Conclusion and Future Directions",
      subtitle: "The Path Forward",
      columns: [
        {
          title: "Ongoing Challenges",
          items: [
            "Need for FDA-approved therapies",
            "Better predictive biomarkers",
            "Optimal combination strategies",
            "Preventing toxicity"
          ]
        },
        {
          title: "Hope on the Horizon",
          items: [
            "Multiple promising agents in trials",
            "Improved understanding of B cell biology",
            "Precision medicine approaches",
            "Possibility of true tolerance"
          ]
        }
      ],
      goal: "Ultimate Goal: Prevent AMR before it occurs through better immune monitoring and early intervention"
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const slide = slides[currentSlide];

  return (
    <div className="w-full h-screen bg-gradient-to-br from-blue-900 to-blue-700 flex flex-col">
      {/* Main Slide Area */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="bg-white rounded-lg shadow-2xl w-full max-w-5xl h-full max-h-[700px] p-12 flex flex-col">
          {/* Title Slide */}
          {slide.type === "title" && (
            <div className="flex-1 flex flex-col items-center justify-center text-center">
              <h1 className="text-5xl font-bold text-blue-900 mb-6">{slide.title}</h1>
              <p className="text-2xl text-gray-600 italic">{slide.subtitle}</p>
            </div>
          )}

          {/* Regular Content Slide */}
          {!slide.type && (
            <>
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-blue-900">{slide.title}</h2>
                {slide.subtitle && (
                  <p className="text-xl text-blue-600 mt-2">{slide.subtitle}</p>
                )}
              </div>

              <div className="flex-1 overflow-auto">
                {/* Table Layout */}
                {slide.table && (
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-blue-100">
                          {slide.table[0].map((header, idx) => (
                            <th key={idx} className="border border-blue-300 p-3 text-left font-semibold text-blue-900">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {slide.table.slice(1).map((row, rowIdx) => (
                          <tr key={rowIdx} className={rowIdx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                            {row.map((cell, cellIdx) => (
                              <td key={cellIdx} className="border border-gray-300 p-3 text-gray-700">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Two Column Layout */}
                {slide.columns && (
                  <div>
                    <div className="grid grid-cols-2 gap-6">
                      {slide.columns.map((col, idx) => (
                        <div key={idx} className="bg-blue-50 rounded-lg p-6">
                          <h3 className="text-xl font-semibold text-blue-800 mb-4">{col.title}</h3>
                          <ul className="space-y-2">
                            {col.items.map((item, itemIdx) => (
                              <li key={itemIdx} className="text-gray-700 flex items-start">
                                <span className="text-blue-600 mr-2">•</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    {slide.outcome && (
                      <div className="mt-6 p-4 bg-green-50 border-l-4 border-green-500 rounded">
                        <p className="text-gray-800 font-semibold">{slide.outcome}</p>
                      </div>
                    )}
                    {slide.goal && (
                      <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
                        <p className="text-gray-800 font-semibold">{slide.goal}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Regular Content */}
                {slide.content && (
                  <div className="space-y-3">
                    {slide.content.map((line, idx) => {
                      if (line === "") return <div key={idx} className="h-2"></div>;
                      if (line.startsWith("•")) {
                        return (
                          <div key={idx} className="flex items-start ml-4">
                            <span className="text-blue-600 mr-2">•</span>
                            <p className="text-gray-700">{line.substring(1).trim()}</p>
                          </div>
                        );
                      }
                      if (line.match(/^\d+\./)) {
                        return (
                          <p key={idx} className="text-gray-700 ml-4 font-medium">{line}</p>
                        );
                      }
                      if (line.includes(":") && !line.includes("→")) {
                        return (
                          <p key={idx} className="text-gray-800 font-semibold mt-2">{line}</p>
                        );
                      }
                      return (
                        <p key={idx} className="text-gray-700">{line}</p>
                      );
                    })}
                  </div>
                )}
              </div>

              {slide.note && (
                <div className="mt-4 p-3 bg-yellow-50 border-l-4 border-yellow-400 rounded">
                  <p className="text-sm text-gray-700 italic">{slide.note}</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="bg-blue-800 p-4 flex items-center justify-between">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="flex items-center gap-2 px-4 py-2 bg-white text-blue-900 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-50 transition"
        >
          <ChevronLeft size={20} />
          Previous
        </button>

        <div className="flex items-center gap-4">
          <button type="button"
            onClick={() => goToSlide(0)}
            className="p-2 bg-white text-blue-900 rounded-lg hover:bg-blue-50 transition"
            aria-label="첫 번째 슬라이드로 이동 (Home)"
          >
            <Home size={20} />
          </button>
          <span className="text-white font-semibold">
            {currentSlide + 1} / {slides.length}
          </span>
        </div>

        <button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className="flex items-center gap-2 px-4 py-2 bg-white text-blue-900 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-50 transition"
        >
          Next
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Slide Thumbnails */}
      <div className="bg-blue-900 p-2 overflow-x-auto">
        <div className="flex gap-2 min-w-max">
          {slides.map((s, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              className={`px-3 py-1 rounded text-xs whitespace-nowrap transition ${
                idx === currentSlide
                  ? 'bg-blue-500 text-white'
                  : 'bg-blue-800 text-blue-200 hover:bg-blue-700'
              }`}
            >
              {idx + 1}. {s.title.substring(0, 30)}...
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Presentation;