"use client";

import { useEffect, useRef, useState } from "react";
import * as f3 from "family-chart";
import "family-chart/styles/family-chart.css";
import type { Data, Datum, TreeDatum } from "family-chart";

const data: Data = [
  {
    id: "ciise",
    data: { "first name": "Ciise", gender: "M" },
    rels: {
      parents: [],
      spouses: [],
      children: [
        "ceeleye",
        "cali",
        "holle",
        "barkhadle",
        "wardiiq",
        "wakhroon",
      ],
    },
  },
  {
    id: "ceeleye",
    data: { "first name": "Ceeleye", gender: "M" },
    rels: { parents: ["ciise"], spouses: [], children: [] },
  },
  {
    id: "cali",
    data: { "first name": "Cali", "known as": "Walaal Doon", gender: "M" },
    rels: { parents: ["ciise"], spouses: [], children: [] },
  },
  {
    id: "holle",
    data: { "first name": "Holle", gender: "M" },
    rels: { parents: ["ciise"], spouses: [], children: [] },
  },
  {
    id: "barkhadle",
    data: { "first name": "Barkhadle", "known as": "Hooroone", gender: "M" },
    rels: { parents: ["ciise"], spouses: [], children: [] },
  },
  {
    id: "wardiiq",
    data: { "first name": "Wardiiq", gender: "M" },
    rels: { parents: ["ciise"], spouses: [], children: [] },
  },
  {
    id: "wakhroon",
    data: { "first name": "Wakhroon", "known as": "Uurweyne", gender: "M" },
    rels: { parents: ["ciise"], spouses: [], children: [] },
  },
];

function personLabel(d: Datum): string {
  const firstName = d.data["first name"] as string | undefined;
  const knownAs = d.data["known as"] as string | undefined;
  return knownAs ? `${firstName} (${knownAs})` : (firstName ?? d.id);
}

function lineageToRoot(id: string): string {
  const chain: string[] = [];
  let current = data.find((d) => d.id === id);

  while (current) {
    chain.push(personLabel(current));
    const fatherId: string | undefined = current.rels.parents?.[0];
    current = fatherId ? data.find((d) => d.id === fatherId) : undefined;
  }

  return chain.join(" ");
}

export default function FamilyTree() {
  const chartRef = useRef<HTMLDivElement>(null);
  const [lineage, setLineage] = useState<string | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const f3Chart = f3
      .createChart("#FamilyChart", data)
      .setSingleParentEmptyCard(false);

    const card = f3Chart
      .setCardHtml()
      .setCardDisplay([["first name"], ["known as"]]);

    card.setOnCardClick((e: MouseEvent, d: TreeDatum) => {
      setLineage(lineageToRoot(d.data.id));
      card.onCardClickDefault(e, d);
    });

    f3Chart.updateTree({ initial: true });
  }, []);

  return (
    <div className="relative h-full w-full">
      <div
        className="f3 h-full w-full bg-[#212121] text-white"
        id="FamilyChart"
        ref={chartRef}
      />
      {lineage && (
        <div className="absolute inset-x-0 bottom-0 border-t border-border bg-background/90 px-4 py-2 text-sm text-foreground backdrop-blur">
          {lineage}
        </div>
      )}
    </div>
  );
}
