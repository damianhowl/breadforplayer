import React, { useState } from "react";
import { Sword, Shield, ArrowRight, ScrollText, MoveRight, Repeat } from "lucide-react";

const STAT_NAMES = [
  "STR",
  "DEX",
  "CON",
  "INT",
  "WIS",
  "CHA",
];

const SKILLS = [
  { name: "Acrobatics", stat: "DEX" },
  { name: "Animal Handling", stat: "WIS" },
  { name: "Arcana", stat: "INT" },
  { name: "Athletics", stat: "STR" },
  { name: "Deception", stat: "CHA" },
  { name: "History", stat: "INT" },
  { name: "Insight", stat: "WIS" },
  { name: "Intimidation", stat: "CHA" },
  { name: "Investigation", stat: "INT" },
  { name: "Medicine", stat: "WIS" },
  { name: "Nature", stat: "INT" },
  { name: "Perception", stat: "WIS" },
  { name: "Performance", stat: "CHA" },
  { name: "Persuasion", stat: "CHA" },
  { name: "Religion", stat: "INT" },
  { name: "Sleight of Hand", stat: "DEX" },
  { name: "Stealth", stat: "DEX" },
  { name: "Survival", stat: "WIS" },
];

function getModifier(score) {
  return Math.floor((score - 10) / 2);
}

function formatMod(mod) {
  return mod >= 0 ? `+${mod}` : `${mod}`;
}

const statIcons = {
  STR: <Sword className="inline w-4 h-4 text-yellow-400 mr-1" />, // Sword for STR
  DEX: <ArrowRight className="inline w-4 h-4 text-yellow-400 mr-1" />, // Arrow for DEX
  CON: <Shield className="inline w-4 h-4 text-yellow-400 mr-1" />, // Shield for CON
  INT: <ScrollText className="inline w-4 h-4 text-yellow-400 mr-1" />, // Scroll for INT
  WIS: <MoveRight className="inline w-4 h-4 text-yellow-400 mr-1" />, // Move for WIS
  CHA: <Repeat className="inline w-4 h-4 text-yellow-400 mr-1" />, // Repeat for CHA
};

const flowchartSteps = [
  { label: "Determine Surprise", icon: <Shield className="w-5 h-5 text-yellow-400" /> },
  { label: "Establish Positions", icon: <MoveRight className="w-5 h-5 text-yellow-400" /> },
  { label: "Roll Initiative", icon: <ScrollText className="w-5 h-5 text-yellow-400" /> },
  {
    label: "Take Turns",
    icon: <Sword className="w-5 h-5 text-yellow-400" />,
    substeps: [
      { label: "Action", icon: <Sword className="w-4 h-4 text-yellow-400" /> },
      { label: "Bonus Action", icon: <Repeat className="w-4 h-4 text-yellow-400" /> },
      { label: "Movement", icon: <ArrowRight className="w-4 h-4 text-yellow-400" /> },
      { label: "Reaction", icon: <Shield className="w-4 h-4 text-yellow-400" /> },
    ],
  },
  { label: "Begin Next Round", icon: <Repeat className="w-5 h-5 text-yellow-400" /> },
];

function App() {
  const [stats, setStats] = useState({
    STR: 10,
    DEX: 10,
    CON: 10,
    INT: 10,
    WIS: 10,
    CHA: 10,
  });
  const [attacks, setAttacks] = useState([]);
  const [newAttack, setNewAttack] = useState({ name: "", stat: "STR" });

  const handleStatChange = (stat, value) => {
    setStats((prev) => ({ ...prev, [stat]: parseInt(value) || 0 }));
  };

  const handleNewAttackChange = (field, value) => {
    setNewAttack((prev) => ({ ...prev, [field]: value }));
  };

  const addAttack = () => {
    if (!newAttack.name.trim()) return;
    setAttacks((prev) => [...prev, { ...newAttack }]);
    setNewAttack({ name: "", stat: "STR" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-yellow-900 to-gray-800 text-yellow-100 flex flex-row font-serif">
      {/* Left Column: Character Sheet */}
      <div className="flex-1 p-10 flex flex-col gap-10 bg-opacity-80 bg-gray-900">
        <div className="mb-6 text-4xl font-bold text-yellow-300 tracking-widest drop-shadow-lg">D&D 5e Player Dashboard</div>
        {/* Core Stats */}
        <div className="bg-yellow-900 bg-opacity-40 rounded-2xl p-8 shadow-xl border border-yellow-700">
          <div className="text-2xl font-semibold mb-6 text-yellow-200">Core Stats</div>
          <div className="grid grid-cols-3 gap-8">
            {STAT_NAMES.map((stat) => (
              <div key={stat} className="flex flex-col items-center py-2 px-4 bg-gray-800 bg-opacity-60 rounded-xl border border-yellow-700 shadow">
                <label className="text-xl font-bold mb-2 flex items-center gap-2">
                  {statIcons[stat]} {stat}
                </label>
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={stats[stat]}
                  onChange={(e) => handleStatChange(stat, e.target.value)}
                  className="w-20 text-center rounded-lg bg-gray-900 border-2 border-yellow-700 text-yellow-100 font-bold text-2xl focus:ring-2 focus:ring-yellow-400 py-2 mb-2"
                />
                <div className="mt-2 text-lg text-yellow-400">Mod: {formatMod(getModifier(stats[stat]))}</div>
              </div>
            ))}
          </div>
        </div>
        {/* Saving Throws */}
        <div className="bg-yellow-900 bg-opacity-40 rounded-2xl p-8 shadow-xl border border-yellow-700">
          <div className="text-2xl font-semibold mb-6 text-yellow-200 flex items-center"><Shield className="w-6 h-6 mr-3" /> Saving Throws</div>
          <div className="grid grid-cols-3 gap-8">
            {STAT_NAMES.map((stat) => (
              <div key={stat} className="flex items-center gap-4 py-2 px-4 bg-gray-800 bg-opacity-60 rounded-xl border border-yellow-700 shadow">
                <span className="font-bold text-yellow-100 text-lg">{stat}</span>
                <span className="text-yellow-400 text-lg">{formatMod(getModifier(stats[stat]))}</span>
              </div>
            ))}
          </div>
        </div>
        {/* Skill Checks */}
        <div className="bg-yellow-900 bg-opacity-40 rounded-2xl p-8 shadow-xl border border-yellow-700">
          <div className="text-2xl font-semibold mb-6 text-yellow-200 flex items-center"><ScrollText className="w-6 h-6 mr-3" /> Skill Checks</div>
          <div className="grid grid-cols-2 gap-6">
            {SKILLS.map((skill) => (
              <div key={skill.name} className="flex items-center gap-4 py-2 px-4 bg-gray-800 bg-opacity-60 rounded-xl border border-yellow-700 shadow">
                <span className="font-bold text-yellow-100 text-lg">{skill.name}</span>
                <span className="text-yellow-400 text-lg">{formatMod(getModifier(stats[skill.stat]))}</span>
                <span className="text-xs text-yellow-500">({skill.stat})</span>
              </div>
            ))}
          </div>
        </div>
        {/* Attacks */}
        <div className="bg-yellow-900 bg-opacity-40 rounded-2xl p-8 shadow-xl border border-yellow-700">
          <div className="text-2xl font-semibold mb-6 text-yellow-200 flex items-center"><Sword className="w-6 h-6 mr-3" /> Attacks</div>
          <div className="mb-6 flex gap-4 items-center">
            <input
              type="text"
              placeholder="Attack Name"
              value={newAttack.name}
              onChange={(e) => handleNewAttackChange("name", e.target.value)}
              className="rounded-lg bg-gray-800 border-2 border-yellow-700 text-yellow-100 px-4 py-2 focus:ring-2 focus:ring-yellow-400 text-lg"
            />
            <select
              value={newAttack.stat}
              onChange={(e) => handleNewAttackChange("stat", e.target.value)}
              className="rounded-lg bg-gray-800 border-2 border-yellow-700 text-yellow-100 px-4 py-2 focus:ring-2 focus:ring-yellow-400 text-lg"
            >
              {STAT_NAMES.map((stat) => (
                <option key={stat} value={stat}>{stat}</option>
              ))}
            </select>
            <button
              onClick={addAttack}
              className="bg-yellow-700 hover:bg-yellow-600 text-yellow-100 font-bold px-6 py-2 rounded-lg shadow flex items-center gap-2 text-lg"
            >
              <Sword className="w-5 h-5" /> Add
            </button>
          </div>
          <div>
            {attacks.length === 0 ? (
              <div className="text-yellow-500 text-lg">No attacks added.</div>
            ) : (
              <ul className="space-y-4">
                {attacks.map((atk, idx) => (
                  <li key={idx} className="flex items-center gap-6 bg-gray-800 bg-opacity-60 rounded-xl px-5 py-3 border border-yellow-700 shadow">
                    <Sword className="w-5 h-5 text-yellow-400 mr-2" />
                    <span className="font-bold text-yellow-100 text-lg">{atk.name}</span>
                    <span className="text-yellow-400 text-lg">To Hit: {formatMod(getModifier(stats[atk.stat]))}</span>
                    <span className="text-xs text-yellow-500">({atk.stat})</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
      {/* Right Column: Combat Flowchart */}
      <div className="w-[800px] flex-shrink-0 p-10 bg-yellow-900 bg-opacity-50 border-l border-yellow-700 flex flex-col items-center justify-start min-h-screen">
        <div className="mb-8 text-4xl font-bold text-yellow-300 tracking-widest drop-shadow-lg">Combat Flowchart</div>
        <div className="flex flex-col items-center gap-12 mt-6">
          {flowchartSteps.map((step, idx) => (
            <div key={step.label} className="relative flex flex-col items-center">
              <div className="bg-gray-900 bg-opacity-90 border-2 border-yellow-700 rounded-2xl px-10 py-6 shadow-xl flex items-center gap-6">
                {step.icon}
                <span className="text-2xl font-bold text-yellow-100">{step.label}</span>
              </div>
              {step.substeps && (
                <div className="mt-4 flex flex-row gap-6">
                  {step.substeps.map((sub, sidx) => (
                    <div key={sub.label} className="bg-yellow-900 bg-opacity-70 border border-yellow-700 rounded-xl px-5 py-2 flex items-center gap-3 shadow">
                      {sub.icon}
                      <span className="text-yellow-100 font-semibold text-lg">{sub.label}</span>
                    </div>
                  ))}
                </div>
              )}
              {/* Arrow to next step */}
              {idx < flowchartSteps.length - 1 && (
                <div className="absolute left-1/2 transform -translate-x-1/2 top-full mt-4">
                  <ArrowRight className="w-10 h-10 text-yellow-400" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
