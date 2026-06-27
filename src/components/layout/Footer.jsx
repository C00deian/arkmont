import { FileText, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { logo, navigation } from "../../data/siteData";

export default function Footer() {
  return (
    <footer className="bg-secondary text-white">
      <div className="container-custom py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <img src={logo} className="h-14 sm:h-16 w-auto mb-4" alt="ARKMONT" />
            <p className="text-slate-300 leading-relaxed max-w-md mb-8">Leading provider of industrial commissioning, testing, and maintenance services. We deliver excellence across oil & gas, petrochemical, power generation, and manufacturing sectors.</p>
            <div className="bg-white/5 p-6 rounded-xl border border-white/10">
              <span className="text-lg font-semibold mb-4 flex items-center gap-2"><FileText className="w-5 text-blue-500" />Corporate details</span>
              <div className="space-y-3 text-sm">
                <div><span className="text-slate-400 block">Full Legal Name</span><b>Arkmont Technology Private Limited</b></div>
                <div><span className="text-slate-400 block">CIN: SRNAC3404031</span><b>-</b></div>
                <div className="flex gap-3"><MapPin className="w-4 shrink-0 text-blue-500" /><span className="text-slate-300">Lonapur Gomati Nagar Extension, Lucknow<br />Pin Code - 226010<br />Uttar Pradesh, India</span></div>
                <div className="flex gap-3"><Mail className="w-4 text-blue-500" /><a href="mailto:admin@arkmont.in" className="text-slate-300">admin@arkmont.in</a></div>
              </div>
            </div>
          </div>
          <div className="lg:pl-8">
            <h3 className="text-lg font-semibold mb-4">Quick links</h3>
            {navigation.slice(2).map(([name, path]) => <Link className="block text-slate-300 mb-2 hover:text-white" key={path} to={path}>{name}</Link>)}
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Office locations</h3>
            <div className="space-y-6 text-slate-300">
              <div><b className="text-white">Gomati Nagar Lucknow</b><p className="text-sm">Main Office</p></div>
              <div><b className="text-white">xxxxx</b><p className="text-sm">xxxx</p></div>
              <div><b className="text-white">xxx</b><p className="text-sm">xxxx</p></div>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row gap-4 justify-between text-sm text-slate-400">
          <p>© 2026 Arkmont Technology Private Limited. All Rights Reserved.</p>
          <div className="flex gap-6"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms of Service</Link></div>
        </div>
      </div>
    </footer>
  );
}
