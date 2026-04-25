import { User, Building2 } from 'lucide-react';
import { Role } from '../../types';
import { cn } from '../../lib/utils';

interface RoleSelectorProps {
  selectedRole: Role;
  onChange: (role: Role) => void;
}

export const RoleSelector = ({ selectedRole, onChange }: RoleSelectorProps) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <button
        onClick={() => onChange('customer')}
        className={cn(
          "flex flex-col items-center p-6 rounded-2xl border-2 transition-all duration-200",
          selectedRole === 'customer' 
            ? "border-indigo-600 bg-indigo-50 text-indigo-900" 
            : "border-slate-200 hover:border-slate-300 text-slate-600"
        )}
      >
        <User className={cn("w-8 h-8 mb-3", selectedRole === 'customer' ? "text-indigo-600" : "text-slate-400")} />
        <span className="font-semibold">I am the Customer</span>
        <span className="text-xs mt-1 opacity-70">Buying services/products</span>
      </button>

      <button
        onClick={() => onChange('vendor')}
        className={cn(
          "flex flex-col items-center p-6 rounded-2xl border-2 transition-all duration-200",
          selectedRole === 'vendor' 
            ? "border-indigo-600 bg-indigo-50 text-indigo-900" 
            : "border-slate-200 hover:border-slate-300 text-slate-600"
        )}
      >
        <Building2 className={cn("w-8 h-8 mb-3", selectedRole === 'vendor' ? "text-indigo-600" : "text-slate-400")} />
        <span className="font-semibold">I am the Vendor</span>
        <span className="text-xs mt-1 opacity-70">Providing services/products</span>
      </button>
    </div>
  );
};
