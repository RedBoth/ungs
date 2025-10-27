import { Routes, Route} from "react-router-dom";
import Header from "./components/ui/Header";
import Navbar from "./components/ui/Navbar";
import Home from "./pages/Home";
import JobPanel from "./pages/JobPanel";
import JobDetail from "./pages/JobDetail";
import Users from "./pages/Users";
import Reports from "./pages/Reports";
import Config from "./pages/Config";

export default function App() {
	return (
		<>
			<Header />
			<Navbar />
			<div>
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/jobs" element={<JobPanel />} />
					<Route path="/jobs/:id" element={<JobDetail />} />
					<Route path="/users" element={<Users />} />
					<Route path="/reports" element={<Reports />} />
					<Route path="/config" element={<Config />} />
				</Routes>
			</div>
		</>
	);
}