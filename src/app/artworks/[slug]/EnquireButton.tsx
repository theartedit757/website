'use client';

import React, { useState } from 'react';
import { Send } from 'lucide-react';
import EnquireModal from '@/components/ui/EnquireModal';

interface EnquireButtonProps {
  artworkTitle: string;
  artistName: string;
  artworkId: string;
}

export default function EnquireButton({
  artworkTitle,
  artistName,
  artworkId,
}: EnquireButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="w-full btn-gallery-primary py-3.5 flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-medium"
      >
        <span>Request Acquisition Details</span>
        <Send className="w-3.5 h-3.5" />
      </button>

      <EnquireModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        artworkTitle={artworkTitle}
        artistName={artistName}
        artworkId={artworkId}
      />
    </>
  );
}
