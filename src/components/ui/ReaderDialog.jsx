import React, { useLayoutEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function ReaderDialog({ children, label, dismiss }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <motion.dialog className="reader-dialog" ref={ref} aria-label={label}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onCancel={event => { event.preventDefault(); dismiss(); }}
      onClick={event => { if (event.target === event.currentTarget) dismiss(); }}>
      {children}
    </motion.dialog>
  );
}
