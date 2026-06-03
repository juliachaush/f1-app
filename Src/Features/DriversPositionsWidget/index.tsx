// components/DriverStandings.tsx

type Driver = {
    id: number;
    position: number;
    name: string;
    country: string;
    flag: string;
    team: string;
    points: number;
};

interface DriverStandingsProps {
    drivers: Driver[];
}

const getPositionBadge = (position: number) => {
    switch (position) {
        case 1:
            return "🏆";
        case 2:
            return "🥈";
        case 3:
            return "🥉";
        default:
            return position;
    }
};

export default function DriverStandings({
                                            drivers,
                                        }: DriverStandingsProps) {
    return (
        <section className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl">
            {/* Header */}
            <div className="border-b border-red-600 bg-linear-to-r from-red-700 to-red-500 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-red-100">
                            FIA Formula 1 World Championship
                        </p>

                        <h2 className="mt-1 text-3xl font-black uppercase text-white">
                            Driver Standings
                        </h2>

                        <p className="mt-1 text-sm text-red-100">
                            Season 2026 • After Round 12
                        </p>
                    </div>

                    <div className="hidden md:block">
                        <span className="text-6xl font-black text-white/20">F1</span>
                    </div>
                </div>
            </div>

            {/* Desktop */}
            <div className="hidden md:block">
                <table className="w-full">
                    <thead className="sticky top-0 bg-zinc-900">
                    <tr className="border-b border-zinc-800 text-xs uppercase tracking-widest text-zinc-400">
                        <th className="px-6 py-4 text-left">Pos</th>
                        <th className="px-6 py-4 text-left">Driver</th>
                        <th className="px-6 py-4 text-left">Team</th>
                        <th className="px-6 py-4 text-right">Points</th>
                    </tr>
                    </thead>

                    <tbody>
                    {drivers.map((driver) => (
                        <tr
                            key={driver.id}
                            className={`
                  border-b border-zinc-900
                  transition-all duration-200
                  hover:bg-zinc-900
                  ${
                                driver.position <= 3
                                    ? "bg-zinc-900/50"
                                    : ""
                            }
                `}
                        >
                            <td className="px-6 py-5">
                                <div className="flex items-center gap-2">
                    <span className="text-lg">
                      {getPositionBadge(driver.position)}
                    </span>

                                    <span className="font-bold text-white">
                      {driver.position}
                    </span>
                                </div>
                            </td>

                            <td className="px-6 py-5">
                                <div className="flex items-center gap-3">
                    <span className="text-2xl">
                      {driver.flag}
                    </span>

                                    <div>
                                        <p className="font-bold text-white">
                                            {driver.name}
                                        </p>

                                        <p className="text-sm text-zinc-500">
                                            {driver.country}
                                        </p>
                                    </div>
                                </div>
                            </td>

                            <td className="px-6 py-5">
                  <span className="font-medium text-zinc-300">
                    {driver.team}
                  </span>
                            </td>

                            <td className="px-6 py-5 text-right">
                  <span className="text-2xl font-black text-white">
                    {driver.points}
                  </span>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile */}
            <div className="divide-y divide-zinc-900 md:hidden">
                {drivers.map((driver) => (
                    <div
                        key={driver.id}
                        className={`
              p-4
              transition-colors
              hover:bg-zinc-900
              ${
                            driver.position <= 3
                                ? "bg-zinc-900/40"
                                : ""
                        }
            `}
                    >
                        <div className="flex items-start justify-between">
                            <div className="flex gap-3">
                                <div className="flex min-w-10 items-center justify-center text-lg font-bold text-white">
                                    {getPositionBadge(driver.position)}
                                </div>

                                <div>
                                    <h3 className="font-bold text-white">
                                        {driver.flag} {driver.name}
                                    </h3>

                                    <p className="text-sm text-zinc-400">
                                        {driver.team}
                                    </p>
                                </div>
                            </div>

                            <div className="text-right">
                                <p className="text-2xl font-black text-white">
                                    {driver.points}
                                </p>

                                <p className="text-xs uppercase tracking-wide text-zinc-500">
                                    pts
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer */}
            <div className="border-t border-zinc-800 bg-zinc-900 px-6 py-3 text-center">
        <span className="text-xs uppercase tracking-widest text-zinc-500">
          Formula 1 • Drivers Championship 2026
        </span>
            </div>
        </section>
    );
}