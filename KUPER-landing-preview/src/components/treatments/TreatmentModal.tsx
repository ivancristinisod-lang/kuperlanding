import { ArrowRight } from 'lucide-react';
import { treatmentCategories, type TreatmentItem } from '../../data/treatments';
import { useTranslation } from '../../i18n/useTranslation';
import { buildTreatmentWhatsAppMessage } from '../../utils/whatsapp';
import { ImageWithFallback } from '../ui/ImageWithFallback';
import { Modal } from '../ui/Modal';
import { WhatsAppAction } from '../ui/WhatsAppAction';

interface TreatmentModalProps {
  treatment: TreatmentItem | null;
  onClose: () => void;
}

export function TreatmentModal({ treatment, onClose }: TreatmentModalProps) {
  const { locale, t } = useTranslation();

  if (!treatment) return null;

  const categoryLabel =
    treatmentCategories.find((cat) => cat.id === treatment.category)?.label[locale] ??
    treatment.category;
  const treatmentName = treatment.name[locale];
  const whatsappMessage = buildTreatmentWhatsAppMessage(treatmentName, locale);

  return (
    <Modal
      isOpen={Boolean(treatment)}
      onClose={onClose}
      title={treatmentName}
      closeLabel={t.treatments.modal.closeLabel}
      maxWidthClass="max-w-lg"
    >
      <div className="space-y-4">
        {treatment.image && (
          <div className="h-44 sm:h-48 w-full rounded-xl overflow-hidden border border-[#DFE6E3] bg-[#F8F6F1]">
            <ImageWithFallback
              asset={treatment.image}
              locale={locale}
              className="w-full h-full"
            />
          </div>
        )}

        <div>
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#006D79]">
            {categoryLabel}
          </span>
          <p className="mt-2 text-[14.5px] sm:text-[15px] leading-relaxed text-[#102F3D]">
            {treatment.extendedDescription[locale]}
          </p>
        </div>

        <div className="pt-3 border-t border-[#DFE6E3] flex justify-end">
          <WhatsAppAction
            message={whatsappMessage}
            label={t.treatments.modal.whatsappButton}
            size="md"
            trailingIcon={<ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />}
          />
        </div>
      </div>
    </Modal>
  );
}
