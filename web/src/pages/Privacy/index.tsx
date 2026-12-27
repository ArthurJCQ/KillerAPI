import { m } from '@/paraglide/messages';

export function PrivacyPage() {
  return (
    <div className="max-w-[800px] px-5 py-[50px] mx-auto text-white">
      <h1 className="mb-8 text-white text-4xl">{m.privacy_policy_title()}</h1>
      <p className="mb-6 text-lg">{m.privacy_policy_description()}</p>
      <h2 className="my-8 text-white text-3xl">
        {m.privacy_policy_information_title()}
      </h2>
      <p className="mb-6 text-lg">
        {m.privacy_policy_information_description()}
      </p>
      <p className="mb-6 text-lg">
        <strong className="text-white">
          {m.privacy_policy_information_description_first_item_subtitle()}
        </strong>
        &nbsp;
        {m.privacy_policy_information_description_first_item_description()}
      </p>
      <p className="mb-6 text-lg">
        <strong className="text-white">
          {m.privacy_policy_information_description_second_item_subtitle()}
        </strong>
        &nbsp;
        {m.privacy_policy_information_description_second_item_description()}
      </p>
      <h2 className="my-8 text-white text-3xl">
        {m.privacy_policy_information_usage_title()}
      </h2>
      <p className="mb-6 text-lg">
        {m.privacy_policy_information_usage_description()}
      </p>
      <ul className="pl-6 mb-6 list-disc">
        <li className="mb-2 text-white text-lg">
          {m.privacy_policy_information_usage_first_item_description()}
        </li>
        <li className="mb-2 text-white text-lg">
          {m.privacy_policy_information_usage_second_item_description()}
        </li>
        <li className="mb-2 text-white text-lg">
          {m.privacy_policy_information_usage_third_item_description()}
        </li>
        <li className="mb-2 text-white text-lg">
          {m.privacy_policy_information_usage_fourth_item_description()}
        </li>
      </ul>
      <h2 className="my-8 text-white text-3xl">
        {m.privacy_policy_information_share_title()}
      </h2>
      <p className="mb-6 text-lg">
        {m.privacy_policy_information_share_description()}
      </p>
      <ul className="pl-6 mb-6 list-disc">
        <li className="mb-2 text-white text-lg">
          {m.privacy_policy_information_share_first_item_description()}
        </li>
        <li className="mb-2 text-white text-lg">
          {m.privacy_policy_information_share_second_item_description()}
        </li>
        <li className="mb-2 text-white text-lg">
          {m.privacy_policy_information_share_third_item_description()}
        </li>
      </ul>
      <h2 className="my-8 text-white text-3xl">
        {m.privacy_policy_security_title()}
      </h2>
      <p className="mb-6 text-lg">{m.privacy_policy_security_description()}</p>
      <h2 className="my-8 text-white text-3xl">
        {m.privacy_policy_confidential_edition_title()}
      </h2>
      <p className="mb-6 text-lg">
        {m.privacy_policy_confidential_edition_description()}
      </p>
      <h2 className="my-8 text-white text-3xl">
        {m.privacy_policy_contact_title()}
      </h2>
      <p className="mb-6 text-lg">
        {m.privacy_policy_contact_description()}&nbsp;
        <strong className="text-white">{m.contact_email()}</strong>.
      </p>
      <p className="mb-6 text-lg">{m.privacy_policy_terms_validation()}</p>
      <p className="mb-6 text-lg">{m.privacy_policy_last_update()}</p>
    </div>
  );
}
