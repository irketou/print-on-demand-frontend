'use client';

import { useEffect, useRef, useState } from 'react';
import { fabric } from 'fabric';
import { useDesignStore } from '@/hooks/useDesignStore';

interface Props {
  baseImageUrl: string;
}

export default function ProductPreview({ baseImageUrl }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { imageUrl, color } = useDesignStore();
  const [canvas, setCanvas] = useState<fabric.Canvas | null>(null);

  // Initialize canvas and load base product image
  useEffect(() => {
    if (!canvasRef.current) return;
    const fabricCanvas = new fabric.Canvas(canvasRef.current);
    setCanvas(fabricCanvas);

    // Load base image
    fabric.Image.fromURL(
      baseImageUrl,
      (img) => {
        if (!img || !img.width || !img.height) {
          console.error('Failed to load base image');
          return;
        }
        fabricCanvas.setWidth(img.width);
        fabricCanvas.setHeight(img.height);
        fabricCanvas.setBackgroundImage(img, fabricCanvas.renderAll.bind(fabricCanvas));
        // Add a transparent overlay that will be colored later
        const overlay = new fabric.Rect({
          width: img.width,
          height: img.height,
          fill: 'rgba(0,0,0,0)',
          selectable: false,
          evented: false,
          data: { isColorOverlay: true },
        });
        fabricCanvas.add(overlay);
        fabricCanvas.sendToBack(overlay);
        fabricCanvas.renderAll();
      },
      { crossOrigin: 'anonymous' }
    );

    return () => {
      fabricCanvas.dispose();
    };
  }, [baseImageUrl]);

  // Update color overlay when color changes
  useEffect(() => {
    if (!canvas) return;
    const overlay = canvas.getObjects().find(obj => obj.data?.isColorOverlay);
    if (overlay) {
      // Convert hex to rgba with 0.4 opacity
      const r = parseInt(color.slice(1,3), 16);
      const g = parseInt(color.slice(3,5), 16);
      const b = parseInt(color.slice(5,7), 16);
      overlay.set('fill', `rgba(${r}, ${g}, ${b}, 0.4)`);
      canvas.renderAll();
    }
  }, [color, canvas]);

  // Add/update user design image
  useEffect(() => {
    if (!canvas || !imageUrl) return;
    fabric.Image.fromURL(
      imageUrl,
      (img) => {
        if (!img) return;
        // Remove previous design
        const existing = canvas.getObjects().find(obj => obj.data?.isDesign);
        if (existing) canvas.remove(existing);
        
        // Scale to fit within canvas (max 200px width)
        const maxWidth = 200;
        if (img.width && img.width > maxWidth) {
          img.scale(maxWidth / img.width);
        }
        img.set({
          left: (canvas.getWidth() || 300) / 2 - (img.getScaledWidth() / 2),
          top: (canvas.getHeight() || 300) / 2 - (img.getScaledHeight() / 2),
          hasControls: true,
          hasBorders: true,
          lockRotation: false,
          data: { isDesign: true },
        });
        canvas.add(img);
        canvas.setActiveObject(img);
        canvas.renderAll();
      },
      { crossOrigin: 'anonymous' }
    );
  }, [imageUrl, canvas]);

  // Helper functions for buttons
  const zoomIn = () => {
    const active = canvas?.getActiveObject();
    if (active) {
      active.scale((active.scaleX || 1) * 1.1);
      canvas?.renderAll();
    }
  };
  const zoomOut = () => {
    const active = canvas?.getActiveObject();
    if (active) {
      active.scale((active.scaleX || 1) * 0.9);
      canvas?.renderAll();
    }
  };
  const rotate = () => {
    const active = canvas?.getActiveObject();
    if (active) {
      active.rotate((active.angle || 0) + 15);
      canvas?.renderAll();
    }
  };

  return (
    <div className="relative">
      <canvas ref={canvasRef} className="border-4 border-yellow-400 rounded-2xl shadow-2xl mx-auto" style={{ maxWidth: '100%', height: 'auto' }} />
      {canvas && (
        <div className="absolute bottom-2 left-2 bg-white/80 p-2 rounded-lg flex gap-2">
          <button onClick={zoomIn} className="bg-blue-500 text-white px-2 py-1 rounded text-sm">Zoom +</button>
          <button onClick={zoomOut} className="bg-blue-500 text-white px-2 py-1 rounded text-sm">Zoom -</button>
          <button onClick={rotate} className="bg-yellow-500 px-2 py-1 rounded text-sm">Rotate</button>
        </div>
      )}
    </div>
  );
}
