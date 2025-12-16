import { Info } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

interface EstimatedLevelDisclaimerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EstimatedLevelDisclaimerModal({
  isOpen,
  onClose,
}: EstimatedLevelDisclaimerModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Info className="w-5 h-5" style={{ color: '#3b82f6' }} />
            About Estimated Levels
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-2">
          <DialogDescription>
            <p style={{
              fontSize: '0.875rem',
              lineHeight: '1.6',
              color: '#475569',
            }}>
              Estimated levels are an educational approximation based on published average 
              pharmacokinetic parameters. Not a measurement. For medical decisions, consult a clinician.
            </p>
          </DialogDescription>
          
          <div style={{
            padding: '12px',
            borderRadius: '12px',
            background: '#f1f5f9',
            border: '1px solid #e2e8f0',
          }}>
            <p style={{
              fontSize: '0.8125rem',
              fontWeight: '600',
              color: '#1e293b',
              marginBottom: '8px',
            }}>
              Important Notes:
            </p>
            <ul style={{
              fontSize: '0.8125rem',
              color: '#475569',
              lineHeight: '1.6',
              paddingLeft: '20px',
              listStyle: 'disc',
            }}>
              <li>This is not medical advice</li>
              <li>Not an actual blood concentration measurement</li>
              <li>Individual responses vary significantly</li>
              <li>Always consult with your healthcare provider</li>
            </ul>
          </div>

          <div>
            <p style={{
              fontSize: '0.75rem',
              fontWeight: '600',
              color: '#64748b',
              marginBottom: '4px',
            }}>
              Sources:
            </p>
            <p style={{
              fontSize: '0.75rem',
              color: '#94a3b8',
              fontStyle: 'italic',
            }}>
              Based on published pharmacokinetic data. Parameters may be updated as new 
              research becomes available.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}


