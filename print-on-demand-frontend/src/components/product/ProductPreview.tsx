'use client';

import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { Canvas, FabricImage, Rect } from 'fabric';
import { useDesignStore } from '@/hooks/useDesignStore';

interface Props {
  baseImageUrl: string;
}

export default function ProductPreview({ baseImageUrl }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { imageUrl, color } = useDesignStore();
  const [canvas, setCanvas] = useState<Canvas | null>(null);
  const [colorOverlay, setColorOverlay] = useState<Rect | null>(null);
  const [userDesign, setUserDesign] = useState<FabricImage | null>(null);

  // Debounce color updates to prevent excessive renders
  const debouncedColor = useMemo(() => {
    let timeoutId: NodeJS.Timeout;
    return (newColor: string) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        if (canvas && colorOverlay) {
          const r = parseInt(newColor.slice(1, 3), 16);
          const g = parseInt(newColor.slice(3, 5), 16);
          const b = parseInt(newColor.slice(5, 7), 16);
          colorOverlay.set('fill', `rgba(${r}, ${g}, ${b}, 0.4)`);
          canvas.renderAll();
        }
      }, 100);
    };
  }, [canvas, colorOverlay]);

  // Initialize canvas and load base product image
  useEffect(() => {
    if (!canvasRef.current) return;

    const fabricCanvas = new Canvas(canvasRef.current, {
      renderOnAddRemove: false, // Performance optimization
      enableRetinaScaling: false, // Prevent unnecessary scaling
      skipTargetFind: false,
      skipOffscreen: true, // Performance optimization
    });

    setCanvas(fabricCanvas);

    // Load base image
    FabricImage.fromURL(baseImageUrl, {
      crossOrigin: 'anonymous'
    }).then((img) => {
      if (!img || !img.width || !img.height) {
        console.error('Failed to load base image');
        return;
      }

      // Optimize image loading
      fabricCanvas.setDimensions({ width: img.width, height: img.height });
      fabricCanvas.backgroundImage = img;

      // Add a transparent overlay that will be colored later
      const overlay = new Rect({
        width: img.width,
        height: img.height,
        fill: 'rgba(0,0,0,0)',
        selectable: false,
        evented: false,
        objectCaching: false, // Performance optimization for static overlay
      });

      fabricCanvas.add(overlay);
      fabricCanvas.sendObjectToBack(overlay);
      setColorOverlay(overlay);
      fabricCanvas.renderAll();
    }).catch((error) => {
      console.error('Failed to load base image:', error);
    });

    return () => {
      fabricCanvas.dispose();
    };
  }, [baseImageUrl]);

  // Update color overlay when color changes (debounced)
  useEffect(() => {
    debouncedColor(color);
  }, [color, debouncedColor]);

  // Optimized image loading with better error handling and performance
  useEffect(() => {
    if (!canvas || !imageUrl) return;

    // Cancel any previous image loading
    let isCancelled = false;

    FabricImage.fromURL(imageUrl, {
      crossOrigin: 'anonymous'
    }).then((img) => {
      if (isCancelled || !img) return;

      // Remove previous design
      if (userDesign) {
        canvas.remove(userDesign);
      }

      // Optimize image scaling
      const maxWidth = 300; // Increased for better quality
      let scale = 1;

      if (img.width && img.width > maxWidth) {
        scale = maxWidth / img.width;
        img.scale(scale);
      }

      // Center the image
      const canvasWidth = canvas.width || 300;
      const canvasHeight = canvas.height || 300;
      const scaledWidth = img.getScaledWidth();
      const scaledHeight = img.getScaledHeight();

      img.set({
        left: (canvasWidth - scaledWidth) / 2,
        top: (canvasHeight - scaledHeight) / 2,
        hasControls: true,
        hasBorders: true,
        lockRotation: false,
        opacity: 1,
        objectCaching: true, // Cache for better performance
      });

      canvas.add(img);
      setUserDesign(img);
      canvas.setActiveObject(img);
      canvas.renderAll();
    }).catch((error) => {
      if (!isCancelled) {
        console.error('Failed to load user design image:', error);
      }
    });

    return () => {
      isCancelled = true;
    };
  }, [canvas, imageUrl, userDesign]);

  // Optimized helper functions using useCallback
  const zoomIn = useCallback(() => {
    const active = canvas?.getActiveObject();
    if (active) {
      active.scale((active.scaleX || 1) * 1.1);
      canvas?.renderAll();
    }
  }, [canvas]);

  const zoomOut = useCallback(() => {
    const active = canvas?.getActiveObject();
    if (active) {
      active.scale((active.scaleX || 1) * 0.9);
      canvas?.renderAll();
    }
  }, [canvas]);

  const rotate = useCallback(() => {
    const active = canvas?.getActiveObject();
    if (active) {
      active.rotate((active.angle || 0) + 15);
      canvas?.renderAll();
    }
  }, [canvas]);

  const deleteDesign = useCallback(() => {
    const active = canvas?.getActiveObject();
    if (active && active === userDesign) {
      canvas?.remove(active);
      setUserDesign(null);
      canvas?.renderAll();
    }
  }, [canvas, userDesign]);

  const increaseOpacity = useCallback(() => {
    const active = canvas?.getActiveObject();
    if (active) {
      const currentOpacity = active.opacity || 1;
      active.set('opacity', Math.min(1, currentOpacity + 0.1));
      canvas?.renderAll();
    }
  }, [canvas]);

  const decreaseOpacity = useCallback(() => {
    const active = canvas?.getActiveObject();
    if (active) {
      const currentOpacity = active.opacity || 1;
      active.set('opacity', Math.max(0.1, currentOpacity - 0.1));
      canvas?.renderAll();
    }
  }, [canvas]);

  const flipHorizontal = useCallback(() => {
    const active = canvas?.getActiveObject();
    if (active) {
      active.set('flipX', !(active.flipX || false));
      canvas?.renderAll();
    }
  }, [canvas]);

  const flipVertical = useCallback(() => {
    const active = canvas?.getActiveObject();
    if (active) {
      active.set('flipY', !(active.flipY || false));
      canvas?.renderAll();
    }
  }, [canvas]);

  const bringToFront = useCallback(() => {
    const active = canvas?.getActiveObject();
    if (active) {
      canvas?.bringObjectToFront(active);
      canvas?.renderAll();
    }
  }, [canvas]);

  const sendToBack = useCallback(() => {
    const active = canvas?.getActiveObject();
    if (active) {
      canvas?.sendObjectToBack(active);
      if (colorOverlay) canvas!.sendObjectToBack(colorOverlay);
      canvas?.renderAll();
    }
  }, [canvas, colorOverlay]);

  const resetDesign = useCallback(() => {
    const active = canvas?.getActiveObject();
    if (active) {
      active.set({
        scaleX: 1,
        scaleY: 1,
        angle: 0,
        opacity: 1,
        flipX: false,
        flipY: false,
        left: (canvas!.width || 300) / 2 - (active.getScaledWidth() / 2),
        top: (canvas!.height || 300) / 2 - (active.getScaledHeight() / 2),
      });
      canvas?.renderAll();
    }
  }, [canvas]);

  const duplicateDesign = useCallback(() => {
    const active = canvas?.getActiveObject();
    if (active && active === userDesign) {
      active.clone().then((cloned: any) => {
        cloned.set({
          left: (cloned.left || 0) + 20,
          top: (cloned.top || 0) + 20,
        });
        canvas?.add(cloned);
        canvas?.setActiveObject(cloned);
        canvas?.renderAll();
      });
    }
  }, [canvas, userDesign]);

  // Optimized keyboard shortcuts handler
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!canvas) return;

    const activeElement = document.activeElement;
    if (activeElement && (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA')) {
      return;
    }

    switch (e.key) {
      case 'Delete':
      case 'Backspace':
        e.preventDefault();
        deleteDesign();
        break;
      case '+':
      case '=':
        e.preventDefault();
        zoomIn();
        break;
      case '-':
        e.preventDefault();
        zoomOut();
        break;
      case 'r':
      case 'R':
        e.preventDefault();
        rotate();
        break;
      case 'd':
      case 'D':
        e.preventDefault();
        duplicateDesign();
        break;
      case 'Escape':
        e.preventDefault();
        resetDesign();
        break;
    }
  }, [canvas, deleteDesign, zoomIn, zoomOut, rotate, duplicateDesign, resetDesign]);

  // Keyboard shortcuts event listener
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="relative">
      <canvas ref={canvasRef} className="border-4 border-yellow-400 rounded-2xl shadow-2xl mx-auto" style={{ maxWidth: '100%', height: 'auto' }} />
      {canvas && (
        <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-lg border border-gray-200 max-w-sm">
          <div className="text-xs font-semibold text-gray-700 mb-2">Outils de personnalisation</div>
          <div className="grid grid-cols-5 gap-1 mb-2">
            <button onClick={zoomIn} className="bg-blue-500 text-white p-2 rounded text-xs hover:bg-blue-600 transition-colors" title="Zoom +">🔍+</button>
            <button onClick={zoomOut} className="bg-blue-500 text-white p-2 rounded text-xs hover:bg-blue-600 transition-colors" title="Zoom -">🔍-</button>
            <button onClick={rotate} className="bg-yellow-500 text-white p-2 rounded text-xs hover:bg-yellow-600 transition-colors" title="Rotation">↻</button>
            <button onClick={resetDesign} className="bg-gray-500 text-white p-2 rounded text-xs hover:bg-gray-600 transition-colors" title="Reset">🔄</button>
            <button onClick={deleteDesign} className="bg-red-500 text-white p-2 rounded text-xs hover:bg-red-600 transition-colors" title="Supprimer">🗑️</button>

            <button onClick={increaseOpacity} className="bg-purple-500 text-white p-2 rounded text-xs hover:bg-purple-600 transition-colors" title="Augmenter opacité">⬆️</button>
            <button onClick={decreaseOpacity} className="bg-purple-500 text-white p-2 rounded text-xs hover:bg-purple-600 transition-colors" title="Diminuer opacité">⬇️</button>
            <button onClick={flipHorizontal} className="bg-green-500 text-white p-2 rounded text-xs hover:bg-green-600 transition-colors" title="Retourner horizontal">⬅️➡️</button>
            <button onClick={flipVertical} className="bg-green-500 text-white p-2 rounded text-xs hover:bg-green-600 transition-colors" title="Retourner vertical">⬆️⬇️</button>
            <button onClick={duplicateDesign} className="bg-orange-500 text-white p-2 rounded text-xs hover:bg-orange-600 transition-colors" title="Dupliquer">📋</button>

            <button onClick={bringToFront} className="bg-indigo-500 text-white p-2 rounded text-xs hover:bg-indigo-600 transition-colors" title="Premier plan">⬆️</button>
            <button onClick={sendToBack} className="bg-indigo-500 text-white p-2 rounded text-xs hover:bg-indigo-600 transition-colors" title="Arrière-plan">⬇️</button>
          </div>
          <div className="text-xs text-gray-500 text-center">
            💡 Cliquez sur l'image • Raccourcis: +/- zoom, R rotation, D dupliquer, Suppr effacer, Échap reset
          </div>
        </div>
      )}
    </div>
  );
}
