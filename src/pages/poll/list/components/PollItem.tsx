import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import PeopleIcon from '@mui/icons-material/People';
import ShareIcon from '@mui/icons-material/Share';
import { Typography } from '@mui/material';
import Tooltip from '@mui/material/Tooltip';
import dayjs from 'dayjs';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';
import { memo, useState, type MouseEventHandler } from 'react';
import { useNavigate } from 'react-router';
import { APP_BASE_URL } from '../../../../constants/baseUrls';
import { APP_ROUTES } from '../../../../constants/routes';
import { useAlert } from '../../../../hooks/useAlert';
import '../styles.css';
import type { Poll } from '../../../../api/polls/polls.types';

dayjs.extend(utc);
dayjs.extend(timezone);

type PollItemProps = {
  deletePoll: (pollId: string) => void;
  editPoll: (pollId: string) => void;
  poll: Poll;
};

const PollItem = ({ poll, editPoll, deletePoll }: PollItemProps) => {
  const navigate = useNavigate();
  const alert = useAlert();

  const [shareLinkToolTipMsg, setShareLinkToolTipMsg] =
    useState('Copy poll link');
  const { id, title, description, createdAt, participantsCount } = poll;

  const formattedCreateDate = dayjs
    .utc(createdAt)
    .local()
    .format('MM/DD/YYYY, hh:mm A');

  const pollViewRoute = APP_ROUTES.POLL_VIEW.build(id);
  const pollLink = APP_BASE_URL + pollViewRoute;

  const onShareIconClick: React.MouseEventHandler<HTMLButtonElement> = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(pollLink);
    setShareLinkToolTipMsg('Copied!');
    setTimeout(() => {
      setShareLinkToolTipMsg('Copy poll link');
    }, 2000);
    alert('Poll link copied', 'success');
  };
  const navigateToPollView = () => navigate(pollViewRoute);
  const onEditPollClick: MouseEventHandler<HTMLButtonElement> = (e) => {
    e.stopPropagation();
    editPoll(id);
  };
  const onDeletePollClick: MouseEventHandler<HTMLButtonElement> = (e) => {
    e.stopPropagation();
    deletePoll(id);
  };
  return (
    <div onClick={navigateToPollView} className="poll-item-container">
      <div className="poll-item-head">
        <Typography className="text-left" variant="h6" color="textPrimary">
          {title}
        </Typography>
        <div className="flex gap-4.5 mt-0.5">
          <button
            type="button"
            onClick={onShareIconClick}
            aria-label={`Copy link for poll: ${title}`}
          >
            <Tooltip placement="top" title={shareLinkToolTipMsg}>
              <ShareIcon color="action" className="text-xl!" />
            </Tooltip>
          </button>
          <button
            type="button"
            onClick={onEditPollClick}
            aria-label={`Edit poll: ${title}`}
          >
            <Tooltip placement="top" title="Edit poll">
              <EditIcon color="action" className="text-xl!" />
            </Tooltip>
          </button>
          <button
            type="button"
            onClick={onDeletePollClick}
            aria-label={`Delete poll: ${title}`}
          >
            <Tooltip placement="top" title="Delete poll">
              <DeleteIcon color="action" className="text-xl!" />
            </Tooltip>
          </button>
        </div>
      </div>
      <Typography className="mt-2! md:mt-3! text-left" color="textMuted">
        {description}
      </Typography>
      <div className="flex justify-between items-center mt-2 md:mt-3">
        <Tooltip title="Participants" placement="right">
          <div>
            <PeopleIcon color="action" className="mr-2 text-lg!" />
            <Typography component="span" color="textMuted" variant="body2">
              {participantsCount}
            </Typography>
          </div>
        </Tooltip>
        <Typography color="textMuted" variant="caption">
          {formattedCreateDate}
        </Typography>
      </div>
    </div>
  );
};

export const MemoizedPollItem = memo(PollItem);
