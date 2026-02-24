import { useState } from "react";
import { BackupWizard } from "../BackupWizard";
import { Button } from "@/components/ui/button";

export default function BackupWizardExample() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setOpen(true)}>Open Backup Wizard</Button>
      <BackupWizard open={open} onOpenChange={setOpen} />
    </div>
  );
}
