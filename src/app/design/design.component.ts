import { Component, HostListener, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

interface DesignItem {
  title: string;
  description: string;
  image: string;
  alt: string;
  overlay: string;
}

@Component({
  selector: 'app-design',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './design.component.html',
  styleUrls: ['./design.component.scss'],
})
export class DesignComponent implements OnDestroy {
  // Keeps the gallery content in one place and preserves the existing portfolio copy.
  designItems: DesignItem[] = [
    {
      title: 'CarsPH UI Design',
      description:
        'A responsive marketplace interface designed for automotive browsing and content presentation. This project focuses on modern UI structure, clean typography, organized spacing, and user-friendly navigation to improve readability and user engagement. The layout highlights responsive sections, content hierarchy, and visual balance suitable for web and mobile experiences.',
      image: 'assets/images/CARSPH.png',
      alt: 'UI design concept',
      overlay: 'UI Design Concept',
    },
    {
      title: 'Compass Logo Design',
      description:
        'A brand identity concept centered around direction, exploration, and professionalism. The compass symbol represents guidance and precision, while the strong contrast, typography, and dark visual theme create a bold and memorable brand presence. The design emphasizes clarity, symbolism, and modern visual branding principles.',
      image: 'assets/images/COMPASS.png',
      alt: 'Logo design',
      overlay: 'Logo Design',
    },
    {
      title: '3X Logistics Logo Design',
      description:
        'A modern logo concept created for a logistics and delivery brand. The design combines minimalist structure, vibrant color contrast, and symbolic elements to represent movement, growth, and reliability. The clean composition and balanced visual styling were developed to support strong brand recognition across digital platforms and marketing materials.',
      image: 'assets/images/LuckinMotion.png',
      alt: 'Logo design',
      overlay: 'Logo Design',
    },
  ];

  selectedItem: DesignItem | null = null;
  isPreviewOpen = false;

  // Controls the image preview zoom level.
  zoomLevel = 1;

  isPanning = false;
  panOffsetX = 0;
  panOffsetY = 0;
  private panStartX = 0;
  private panStartY = 0;
  private panStartOffsetX = 0;
  private panStartOffsetY = 0;

  @HostListener('document:keydown.escape')
  handleEscapeKey(): void {
    if (this.isPreviewOpen) {
      this.closePreview();
    }
  }

  // Opens the fullscreen preview for a selected gallery image.
  openPreview(item: DesignItem): void {
    this.selectedItem = item;
    this.isPreviewOpen = true;

    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  }

  // Closes the preview and restores normal page scrolling.
  closePreview(): void {
    this.isPreviewOpen = false;
    this.selectedItem = null;

    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }

  // Increases the image zoom level up to 500%.
  zoomIn(): void {
    this.updateZoom(Math.min(this.zoomLevel + 0.25, 5));
  }

  zoomOut(): void {
    this.updateZoom(Math.max(this.zoomLevel - 0.25, 0.5));
  }

  resetZoom(): void {
    this.updateZoom(1);
  }

  private updateZoom(nextZoom: number): void {
    if (nextZoom === this.zoomLevel) return;

    this.zoomLevel = nextZoom;
    this.panOffsetX = 0;
    this.panOffsetY = 0;
  }

  startPan(event: PointerEvent): void {
    if (this.zoomLevel <= 1) return;

    const image = event.currentTarget as HTMLImageElement;

    this.isPanning = true;
    this.panStartX = event.clientX;
    this.panStartY = event.clientY;
    this.panStartOffsetX = this.panOffsetX;
    this.panStartOffsetY = this.panOffsetY;

    image.setPointerCapture(event.pointerId);
    event.preventDefault();
  }

  panImage(event: PointerEvent): void {
    if (!this.isPanning) return;

    const image = event.currentTarget as HTMLImageElement;
    const container = image.parentElement;
    if (!container) return;

    const maxPanX = Math.max(
      0,
      (image.offsetWidth * this.zoomLevel - container.clientWidth) / 2,
    );
    const maxPanY = Math.max(
      0,
      (image.offsetHeight * this.zoomLevel - container.clientHeight) / 2,
    );

    const requestedX = this.panStartOffsetX + (event.clientX - this.panStartX);
    const requestedY = this.panStartOffsetY + (event.clientY - this.panStartY);

    this.panOffsetX = Math.max(-maxPanX, Math.min(maxPanX, requestedX));
    this.panOffsetY = Math.max(-maxPanY, Math.min(maxPanY, requestedY));
  }

  endPan(): void {
    this.isPanning = false;
  }

  ngOnDestroy(): void {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }
}
