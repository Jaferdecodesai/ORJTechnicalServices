import { MessageCircleMore, Phone } from 'lucide-react';
import { company } from '../data';

/**
 * Phone-only action bar pinned to the thumb zone.
 * Service businesses live on the call: on a phone the two things a visitor
 * needs are always one tap away at the bottom of the screen, rather than in a
 * floating rail near the top where a thumb cannot reach.
 */
export function MobileActionBar() {
  return (
    <div className="mobile-action-bar" role="group" aria-label="Contact ORJ">
      <a className="mobile-action-bar__call" href={`tel:${company.primaryPhoneHref}`}>
        <Phone size={19} aria-hidden="true" />
        <span>
          Call now
          <small>{company.primaryPhone}</small>
        </span>
      </a>
      <a
        className="mobile-action-bar__wa"
        href={company.whatsappUrl}
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircleMore size={19} aria-hidden="true" />
        <span>
          WhatsApp
          <small>Fastest reply</small>
        </span>
      </a>
    </div>
  );
}
