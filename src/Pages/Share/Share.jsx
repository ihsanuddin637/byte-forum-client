import React from "react";
import { FaFacebook, FaWhatsapp } from "react-icons/fa";
import { PiShareFatThin } from "react-icons/pi";
import { FacebookShareButton, WhatsappShareButton } from "react-share";

const Share = () => {
  const currentPageUrl = window.location.href;
  return (
    <div>
      <PiShareFatThin
        onClick={() => document.getElementById("my_modal_2").showModal()}
      />
      <dialog id="my_modal_2" className="modal">
        <div className="modal-box text-center space-y-4 space-x-2">
          <h3 className="font-bold text-lg">Share this post</h3>
          <FacebookShareButton url={currentPageUrl} hashtag="#code">
            <button className="btn btn-primary flex items-center gap-2">
              <FaFacebook className="hover:text-[#1877F2] text-2xl" /> Share on Facebook
            </button>
          </FacebookShareButton>
          <WhatsappShareButton url={currentPageUrl} hashtag="#code">
            <button className="btn bg-[#25D366] text-[#e0e7ff] flex items-center gap-2">
              <FaWhatsapp className="text-white text-2xl" /> Share on WhatsApp
            </button>
          </WhatsappShareButton>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    </div>
  );
};

export default Share;
