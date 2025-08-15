
"use client";

import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { complianceDocuments as initialDocs } from "@/lib/data";
import { vehicles } from "@/lib/data";
import type { ComplianceDocument } from "@/lib/types";
import { FileText, PlusCircle } from "lucide-react";
import { AddComplianceDocDialog } from "@/components/add-compliance-doc-dialog";

export default function CompliancePage() {
  const [documents, setDocuments] = useState<ComplianceDocument[]>(initialDocs);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Valid': return 'default';
      case 'Expiring Soon': return 'secondary';
      case 'Expired': return 'destructive';
      default: return 'outline';
    }
  };
  
  const handleAddDocument = (newDoc: Omit<ComplianceDocument, 'id'>) => {
    setDocuments(prev => [...prev, { ...newDoc, id: String(prev.length + 1) }]);
  };

  return (
    <>
      <div className="p-6">
        <PageHeader
          title="Compliance & Documents"
          description="Manage insurance, registration, and other important documents."
          icon={FileText}
        >
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Document
          </Button>
        </PageHeader>
        <Card>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Document</TableHead>
                  <TableHead>Vehicle</TableHead>
                  <TableHead>Expiry Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {documents.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell>{doc.document}</TableCell>
                    <TableCell>{doc.vehicle}</TableCell>
                    <TableCell>{doc.expiryDate}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(doc.status) as any}>
                        {doc.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
      <AddComplianceDocDialog
        isOpen={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onAddDocument={handleAddDocument}
        vehicles={vehicles}
      />
    </>
  );
}

