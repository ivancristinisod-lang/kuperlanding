import { ArrowRight, ExternalLink, Instagram, ShieldCheck } from 'lucide-react';
import { resultCategories, type ResultCaseItem } from '../../data/results';
import { useTranslation } from '../../i18n/useTranslation';
import { buildTreatmentWhatsAppMessage } from '../../utils/whatsapp';
import { ImagePlaceholder } from '../ui/ImagePlaceholder';
import { ImageWithFallback } from '../ui/ImageWithFallback';
import { Modal } from '../ui/Modal';
import { WhatsAppAction } from '../ui/WhatsAppAction';
import { BeforeAfterSlider } from './BeforeAfterSlider';

interface ResultModalProps {
  item: ResultCaseItem | null;
  onClose: () => void;
}

export function ResultModal({ item, onClose }: ResultModalProps) {
  const { locale, t } = useTranslation();

  if (!item) return null;

  const categoryLabel =
    resultCategories.find((c) => c.id === item.category)?.label[locale] ?? item.category;

  const canShowBeforeAfter = Boolean(
    item.hasPatientConsent && item.beforeImage && item.afterImage,
  );
  const canShowCover = Boolean(item.hasPatientConsent && item.coverImage);
  const whatsappMessage = buildTreatmentWhatsAppMessage(item.name[locale], locale);

  return (
    <Modal
      isOpen={Boolean(item)}
      onClose={onClose}
      title={item.name[locale]}
      closeLabel={t.results.modal.closeLabel}
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#596C73]">
          <span className="font-semibold uppercase tracking-[0.16em] text-[#006D79]">
            {categoryLabel}
          </span>
          {item.date && (
            <>
              <span aria-hidden="true">·</span>
              <span>{item.date}</span>
            </>
          )}
        </div>

        {canShowBeforeAfter && item.beforeImage && item.afterImage ? (
          <BeforeAfterSlider
            beforeSrc={item.beforeImage}
            afterSrc={item.afterImage}
            beforeAlt={`${item.name[locale]} - ${t.results.beforeLabel}`}
            afterAlt={`${item.name[locale]} - ${t.results.afterLabel}`}
            beforeLabel={t.results.beforeLabel}
            afterLabel={t.results.afterLabel}
            ariaLabel={t.results.sliderAriaLabel}
          />
        ) : canShowCover && item.coverImage ? (
          <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#DFE6E3]">
            <img
              src={item.coverImage}
              alt={item.name[locale]}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        ) : item.placeholderImage ? (
          <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-[#DFE6E3]">
            <ImageWithFallback
              asset={item.placeholderImage}
              locale={locale}
              className="w-full h-full"
            />
          </div>
        ) : (
          <ImagePlaceholder
            title={item.name[locale]}
            subtitle={t.results.pendingMaterialNote}
            categoryLabel={categoryLabel}
            className="rounded-xl border border-[#DFE6E3]"
          />
        )}

        <p className="text-[15px] leading-relaxed text-[#102F3D]">
          {item.description[locale]}
        </p>

        {/* Consentimiento / Aviso provisional */}
        <div className="rounded-xl bg-[#F8F6F1] border border-[#DFE6E3] p-4 flex items-start gap-3">
          <ShieldCheck
            className="w-5 h-5 text-[#008B99] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-xs sm:text-sm text-[#596C73] leading-relaxed">
            {item.hasPatientConsent && !item.isProvisional
              ? t.results.modal.consentNotice
              : t.results.modal.provisionalNotice}
          </p>
        </div>

        {/* Enlace a Instagram con fallback */}
        <div className="pt-2 border-t border-[#DFE6E3] flex flex-wrap items-center justify-between gap-4">
          {item.instagramUrl ? (
            <a
              href={item.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#102F3D] hover:text-[#006D79] transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#008B99]" aria-hidden="true" />
              <span>{t.results.viewOriginalPost}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
            </a>
          ) : (
            <p className="text-xs text-[#596C73] max-w-xs">
              {t.results.instagramUnavailable}
            </p>
          )}

          <WhatsAppAction
            message={whatsappMessage}
            label={t.results.modal.whatsappButton}
            trailingIcon={<ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />}
          />
        </div>
      </div>
    </Modal>
  );
}
