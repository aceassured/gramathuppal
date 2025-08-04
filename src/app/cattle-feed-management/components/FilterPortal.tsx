import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";

interface Position {
  top: number;
  left: number | 'auto';
  right: number | 'auto';
}

interface FilterPortalProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLDivElement | null>;
  children: React.ReactNode;
}

const FilterPortal: React.FC<FilterPortalProps> = ({
  isOpen,
  onClose,
  triggerRef,
  children,
}) => {
  const [position, setPosition] = useState<Position>({ top: 0, left: 'auto', right: 'auto' });
  const [showMobileFullscreen, setShowMobileFullscreen] = useState<boolean>(false);
  const filterRef = useRef<HTMLDivElement>(null);

  // Check if mobile view
  const isMobile = (): boolean => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768; // md breakpoint
  };

  // Calculate position near the trigger
  useEffect(() => {
    if (isOpen && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const isMobileView = isMobile();
      
      setShowMobileFullscreen(isMobileView);

      if (!isMobileView) {
        // Desktop/tablet positioning
        const dropdownWidth = 400; // max-width of dropdown
        const spaceRight = viewportWidth - rect.right;
        const spaceLeft = rect.left;
        const spaceBelow = viewportHeight - rect.bottom;
        
        let top = rect.bottom + window.scrollY + 10;
        let left: number | 'auto' = 'auto';
        let right: number | 'auto' = 'auto';
        
        // Determine horizontal position
        if (spaceRight >= dropdownWidth) {
          // Position to the right of trigger
          left = rect.right + window.scrollX - dropdownWidth;
          right = 'auto';
        } else if (spaceLeft >= dropdownWidth) {
          // Position to the left of trigger
          right = viewportWidth - rect.left - window.scrollX;
          left = 'auto';
        } else {
          // Center horizontally with some margin
          left = Math.max(20, (viewportWidth - dropdownWidth) / 2);
          right = 'auto';
        }
        
        // Check if there's enough space below
        if (spaceBelow < 500 && rect.top > 500) {
          // Position above trigger
          top = rect.top + window.scrollY - 10;
        }
        
        setPosition({ top, left, right });
      }
    }
  }, [isOpen, triggerRef]);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        filterRef.current &&
        !filterRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleEscape);
      // Prevent body scroll on mobile when modal is open
      if (showMobileFullscreen) {
        document.body.style.overflow = 'hidden';
      }
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [onClose, isOpen, showMobileFullscreen]);

  // Handle window resize
  useEffect(() => {
    const handleResize = (): void => {
      if (isOpen && triggerRef.current) {
        const isMobileView = isMobile();
        setShowMobileFullscreen(isMobileView);
        
        if (!isMobileView) {
          // Recalculate position on resize
          const rect = triggerRef.current.getBoundingClientRect();
          const viewportWidth = window.innerWidth;
          const dropdownWidth = 400;
          
          let left: number | 'auto' = 'auto';
          let right: number | 'auto' = 'auto';
          
          if (viewportWidth - rect.right >= dropdownWidth) {
            left = rect.right + window.scrollX - dropdownWidth;
          } else {
            right = viewportWidth - rect.left - window.scrollX;
          }
          
          setPosition(prev => ({ ...prev, left, right }));
        }
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isOpen, triggerRef]);

  if (!isOpen || typeof window === "undefined") return null;

  // Mobile fullscreen modal
  if (showMobileFullscreen) {
    return createPortal(
      <div className="fixed inset-0 z-[9999] bg-black bg-opacity-50 flex items-end justify-center">
        <div
          ref={filterRef}
          className="w-full max-h-[90vh] bg-white rounded-t-2xl shadow-2xl animate-slide-up"
          style={{
            animation: 'slideUp 0.3s ease-out'
          }}
        >
          <style>{`
            @keyframes slideUp {
              from {
                transform: translateY(100%);
              }
              to {
                transform: translateY(0);
              }
            }
          `}</style>
          {children}
        </div>
      </div>,
      document.body
    );
  }

  // Desktop/tablet positioned dropdown
  const positionStyle: React.CSSProperties = {
    top: `${position.top}px`,
    // ...(typeof position.left === 'number' ? { left: `${position.left}px` } : {}),
    ...(typeof position.right === 'number' ? { right: `${position.right}px` } : {}),
  };

  return createPortal(
    <div
      ref={filterRef}
      className="fixed md:left-[30vw] xxl:left-[75vw] xll:left-[40vw] xl:left-[40vw] lg:left-[40vw] z-[9999] bg-white rounded-lg shadow-2xl 
                 w-[95vw] max-w-[400px]
                 ssm:w-[85vw] 
                 md:w-[400px]
                 animate-fade-in"
      style={{
        ...positionStyle,
        animation: 'fadeIn 0.2s ease-out'
      }}
    >
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(-10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
      {children}
    </div>,
    document.body
  );
};

export default FilterPortal;