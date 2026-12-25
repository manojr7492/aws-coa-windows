# GetInferRulesJobResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**job_id** | **str** | Handle of the inference job. | 
**status** | **str** | Job status: IN_PROGRESS | COMPLETED | FAILED. Aligned with the Metrics import job status vocabulary so the async UX matches. | 
**error** | **str** | Error message if status is FAILED. | [optional] 
**errors** | **List[str]** | Structured error list if status is FAILED (parity with the Metrics import job; the UI renders the first few). | [optional] 
**inferred_count** | **float** | Number of Rules written to the store as PENDING_REVIEW (once completed). | [optional] 
**processed** | **float** | Candidate rules processed so far (metric-aligned progress counter). Infer is a single opaque pass today, so this jumps to the candidate count on completion; forward-compatible with chunked progress. | [optional] 
**total** | **float** | Total candidate rules to process (metric-aligned progress counter). Pairs with &#x60;processed&#x60; for a \&quot;{processed}/{total}\&quot; progress readout. | [optional] 
**warnings** | **List[str]** | Non-fatal advisories raised during inference — e.g. nothing could be inferred from the schema, or properties that were skipped. Parity with the import job so a zero/partial result explains itself. | [optional] 

## Example

```python
from coa_control_plane_server.models.get_infer_rules_job_response_content import GetInferRulesJobResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of GetInferRulesJobResponseContent from a JSON string
get_infer_rules_job_response_content_instance = GetInferRulesJobResponseContent.from_json(json)
# print the JSON string representation of the object
print(GetInferRulesJobResponseContent.to_json())

# convert the object into a dict
get_infer_rules_job_response_content_dict = get_infer_rules_job_response_content_instance.to_dict()
# create an instance of GetInferRulesJobResponseContent from a dict
get_infer_rules_job_response_content_from_dict = GetInferRulesJobResponseContent.from_dict(get_infer_rules_job_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


