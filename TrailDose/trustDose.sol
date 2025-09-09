// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

contract ClinicalTrialRegistry is Ownable {
    struct Trial {
        uint256 id;
        string title;
        string conditionName;
        string[] milestones;
        string[] treatmentArms;
        string[] eventLog;
        address investigator;
        uint256 patientCount;
        bool isActive;
    }

    struct TrialView {
        uint256 id;
        string title;
        string conditionName;
        string[] milestones;
        string[] treatmentArms;
        string[] eventLog;
        address investigator;
        uint256 patientCount;
        bool isActive;
    }

    Trial[] private trials;
    uint256 private trialCount;

    event TrialCreated(
        uint256 indexed trialId,
        string title,
        address investigator
    );

    event TrialUpdated(
        uint256 indexed trialId,
        string updatedField,
        string newValue
    );

    event PatientEnrolled(uint256 indexed trialId, uint256 newPatientCount);

    constructor() Ownable(msg.sender) {}

    function createTrial(
        string memory _title,
        string memory _conditionName,
        string[] memory _milestones,
        string[] memory _treatmentArms,
        address _investigator
    ) external onlyOwner {
        trialCount++;
        trials.push(Trial({
            id: trialCount,
            title: _title,
            conditionName: _conditionName,
            milestones: _milestones,
            treatmentArms: _treatmentArms,
            eventLog: new string[](0),
            investigator: _investigator,
            patientCount: 0,
            isActive: true
        }));

        emit TrialCreated(trialCount, _title, _investigator);
    }

    function updateTrial(
        uint256 _trialId,
        string memory _title,
        string memory _conditionName
    ) external onlyOwner {
        Trial storage trial = trials[_trialId - 1];
        trial.title = _title;
        trial.conditionName = _conditionName;

        emit TrialUpdated(_trialId, "title", _title);
        emit TrialUpdated(_trialId, "conditionName", _conditionName);
    }

    function addMilestone(
        uint256 _trialId,
        string memory _milestone
    ) external onlyOwner {
        trials[_trialId - 1].milestones.push(_milestone);
        trials[_trialId - 1].eventLog.push(
            string(abi.encodePacked("Milestone added: ", _milestone))
        );
    }

    function enrollPatient(uint256 _trialId) external {
        trials[_trialId - 1].patientCount++;
        emit PatientEnrolled(_trialId, trials[_trialId - 1].patientCount);
    }

    // Fixed: Uses 'viaIR: true' to avoid stack too deep
    function getAllTrials() external view returns (TrialView[] memory) {
        uint256 length = trials.length;
        TrialView[] memory allTrials = new TrialView[](length);

        for (uint256 i = 0; i < length; i++) {
            Trial storage trial = trials[i];
            allTrials[i] = TrialView({
                id: trial.id,
                title: trial.title,
                conditionName: trial.conditionName,
                milestones: trial.milestones,
                treatmentArms: trial.treatmentArms,
                eventLog: trial.eventLog,
                investigator: trial.investigator,
                patientCount: trial.patientCount,
                isActive: trial.isActive
            });
        }

        return allTrials;
    }

    function getTrialCount() external view returns (uint256) {
        return trialCount;
    }
}