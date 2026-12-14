import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router';
import CaseStudy from './CaseStudy';
import { plmc } from '../data/caseStudies/plmc';
import { sage } from '../data/caseStudies/sage';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/work/:slug" element={<CaseStudy />} />
        <Route path="/" element={<div>HOME</div>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('CaseStudy page', () => {
  it('renders the PLMC case study for its slug', () => {
    renderAt('/work/plmc');
    expect(screen.getByText(plmc.eyebrowRight)).toBeInTheDocument();
    // Headline accent phrase renders in its own span.
    expect(screen.getByText(plmc.headlineAccent)).toBeInTheDocument();
    // Chapter nav is present.
    expect(screen.getByRole('link', { name: 'Brief' })).toBeInTheDocument();
  });

  it('drives content from the data object (meta + decisions)', () => {
    renderAt('/work/plmc');
    expect(screen.getByText(plmc.meta.role)).toBeInTheDocument();
    expect(screen.getByText(plmc.process.decisions[0].title)).toBeInTheDocument();
  });

  it('renders the Sage case study for its slug', () => {
    renderAt('/work/sage');
    expect(screen.getByText(sage.eyebrowRight)).toBeInTheDocument();
    expect(screen.getByText(sage.headlineAccent)).toBeInTheDocument();
  });

  it('offers an image collage when the case study has assets', async () => {
    const user = userEvent.setup();
    renderAt('/work/plmc');
    await user.click(screen.getByRole('button', { name: /show me the images/i }));
    expect(screen.getByRole('dialog', { name: plmc.eyebrowRight })).toBeInTheDocument();
  });

  it('skips the Users chapter when a case study omits it', () => {
    renderAt('/work/parker-ace');
    expect(screen.getByRole('link', { name: 'Process' })).toBeInTheDocument();
    expect(screen.queryByText(/Two sides/i)).toBeNull();
    expect(screen.getByText(/Three calls did most of the work/i)).toBeInTheDocument();
  });

  it('skips Two Members on Sage', () => {
    renderAt('/work/sage');
    expect(screen.getByRole('link', { name: 'Process' })).toBeInTheDocument();
    expect(screen.queryByText(/Two members/i)).toBeNull();
  });

  it('renders Bexa without a Users chapter and with the feature callout', () => {
    renderAt('/work/bexa');
    expect(screen.getByText(/Running it as a service took four systems/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Process' })).toBeInTheDocument();
    expect(screen.queryByText(/Four roles/i)).toBeNull();
    expect(screen.getByText(/The numbers couldn't be trusted/i)).toBeInTheDocument();
    expect(screen.getByText(/All four are live/i)).toBeInTheDocument();
  });

  it('redirects an unknown slug back to home', () => {
    renderAt('/work/does-not-exist');
    expect(screen.getByText('HOME')).toBeInTheDocument();
    expect(screen.queryByText(plmc.eyebrowRight)).toBeNull();
  });
});
