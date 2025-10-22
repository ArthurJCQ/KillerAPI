import { useContext } from 'react';
import { Outlet } from 'react-router-dom';

import { Modal } from '@/components/Modal';
import { ModalContext } from '@/context/modal';
import { classNames } from '@/helpers/utils';
import { useSession } from '@/services/player/queries';

export function Layout() {
  const { modal, closeModal } = useContext(ModalContext);
  const { isLoading, session, refetchSession } = useSession();

  return (
    <div className="flex h-full">
      <div className={classNames('w-full mx-auto')}>
        <section className="mx-auto">
          <Outlet context={{ isLoading, session, refetchSession }} />
        </section>
      </div>
      {modal && <Modal closeModal={closeModal}>{modal}</Modal>}
    </div>
  );
}
