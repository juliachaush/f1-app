import DriverStandings from '../Src/Features/DriversPositionsWidget/index'
import {drivers} from '@/Src/MockData/mockedDrivers'

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <DriverStandings drivers={drivers} />
    </div>
  );
}
