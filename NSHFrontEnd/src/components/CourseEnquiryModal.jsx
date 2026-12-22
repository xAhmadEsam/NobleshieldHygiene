import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

const recipient = 'nobleshieldhygiene@gmail.com';
const whatsappNumber = '447526098834';

export default function CourseEnquiryModal({ open, onClose }) {
  const { t } = useTranslation();
  const formRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.classList.add('modal-open');
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('modal-open');
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  function getFormData() {
    if (!formRef.current.reportValidity()) return null;
    return Object.fromEntries(new FormData(formRef.current).entries());
  }

  function buildMessage(data) {
    return `${t('enquiry.messageName')}: ${data.name}\n${t('enquiry.messageEmail')}: ${data.email}\n${t('enquiry.messagePhone')}: ${data.phone}\n${t('enquiry.messageCourse')}: ${t(`enquiry.courseOptions.${data.course}`)}\n\n${t('enquiry.messageSubject')}: ${data.subject}\n\n${t('enquiry.messageMessage')}:\n${data.message}`;
  }

  function sendWhatsApp() {
    const data = getFormData();
    if (!data) return;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(buildMessage(data))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  }

  function sendEmail() {
    const data = getFormData();
    if (!data) return;
    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(buildMessage(data))}`;
    window.location.href = mailto;
    onClose();
  }

  return (
    <>
      <div className="modal fade show" id="courseModal" tabIndex="-1" role="dialog" aria-labelledby="courseModalLabel" aria-modal="true" style={{ display: 'block' }} onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="courseModalLabel">{t('enquiry.title')}</h5>
              <button type="button" className="btn-close" onClick={onClose} aria-label={t('enquiry.close')} />
            </div>
            <div className="modal-body">
              <form id="courseForm" ref={formRef} onSubmit={(event) => event.preventDefault()}>
                <div className="mb-3">
                  <label htmlFor="inputName" className="form-label">{t('enquiry.name')}</label>
                  <input type="text" className="form-control" id="inputName" name="name" placeholder={t('enquiry.namePlaceholder')} required />
                </div>
                <div className="mb-3">
                  <label htmlFor="inputEmail" className="form-label">{t('enquiry.email')}</label>
                  <input type="email" className="form-control" id="inputEmail" name="email" placeholder={t('enquiry.emailPlaceholder')} required />
                </div>
                <div className="mb-3">
                  <label htmlFor="inputPhone" className="form-label">{t('enquiry.phone')}</label>
                  <input type="tel" className="form-control" id="inputPhone" name="phone" placeholder={t('enquiry.phonePlaceholder')} required />
                </div>
                <div className="mb-3">
                  <label htmlFor="selectCourse" className="form-label">{t('enquiry.course')}</label>
                  <select id="selectCourse" name="course" className="form-select" required defaultValue="">
                    <option value="">{t('enquiry.chooseCourse')}</option>
                    <option value="level1">{t('enquiry.courseOptions.level1')}</option>
                    <option value="level2">{t('enquiry.courseOptions.level2')}</option>
                    <option value="level3">{t('enquiry.courseOptions.level3')}</option>
                    <option value="haccp">{t('enquiry.courseOptions.haccp')}</option>
                    <option value="group">{t('enquiry.courseOptions.group')}</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label htmlFor="inputSubject" className="form-label">{t('enquiry.subject')}</label>
                  <input type="text" className="form-control" id="inputSubject" name="subject" placeholder={t('enquiry.subjectPlaceholder')} required />
                </div>
                <div className="mb-3">
                  <label htmlFor="textareaMessage" className="form-label">{t('enquiry.message')}</label>
                  <textarea id="textareaMessage" name="message" className="form-control" rows="4" placeholder={t('enquiry.messagePlaceholder')} required />
                </div>
              </form>
              <div className="d-flex gap-2">
                <button type="button" className="btn btn-success flex-fill" onClick={sendWhatsApp}>{t('enquiry.sendWhatsApp')}</button>
                <button type="button" className="btn btn-secondary flex-fill" onClick={sendEmail}>{t('enquiry.sendEmail')}</button>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-link" onClick={onClose}>{t('enquiry.close')}</button>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" />
    </>
  );
}